require 'cgi'

NEW_GIF_MARKER = '<!--新着gif挿入箇所-->'
HTML_TOKEN = %r{
  <!--.*?(?:-->|\z)
  | <(?<raw>script|style|textarea|title)\b(?:[^"'<>]|"[^"]*"|'[^']*')*>.*?(?:</\k<raw>\s*>|\z)
  | <(?<tag>[a-z][a-z0-9:_-]*)(?=[\s/>])(?<attributes>(?:[^"'<>]|"[^"]*"|'[^']*')*)>
}imx
HTML_ATTRIBUTE = /\s+([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'`=<>]+)))?/

def attribute_value(element, attribute_name)
  attribute = element[:attributes].scan(HTML_ATTRIBUTE).find { |name, *| name.casecmp?(attribute_name) }
  value = attribute&.drop(1)&.compact&.first
  CGI.unescapeHTML(value) if value
end

def gallery_location(lines)
  markers = lines.each_index.select { |index| lines[index].strip == NEW_GIF_MARKER }
  abort 'Expected exactly one new GIF insertion marker in index.html.' unless markers.size == 1

  marker = markers.first
  html = lines.join
  gallery_start = nil
  html.scan(HTML_TOKEN) do
    element = Regexp.last_match
    next unless element[:tag]&.casecmp?('section')
    next unless attribute_value(element, 'class').to_s.split.include?('gif-gallery')

    gallery_start = html[0...element.begin(0)].count("\n")
    break
  end
  gallery_end = gallery_start && (gallery_start + 1...lines.size).find { |index| lines[index].strip.casecmp?('</section>') }
  unless gallery_end && marker.between?(gallery_start + 1, gallery_end - 1)
    abort 'The new GIF insertion marker must be inside the gallery.'
  end
  [marker, (gallery_start...gallery_end)]
end

def gallery_images(html, image_url)
  images = []
  html.scan(HTML_TOKEN) do
    image = Regexp.last_match
    next unless image[:tag]&.casecmp?('img')

    source = attribute_value(image, 'src')
    images << image if source&.delete_prefix('./') == image_url.delete_prefix('./')
  end
  images
end

def gif_dimensions(workspace)
  signature, width, height = File.binread("/app/images/#{workspace}.gif", 10).to_s.unpack('A6v2')
  unless %w[GIF87a GIF89a].include?(signature) && width.to_i.positive? && height.to_i.positive?
    abort 'The image must be a GIF with valid dimensions.'
  end
  [width, height]
end

def insert_gallery_card(lines, marker, workspace, image_url, title, description)
  width, height = gif_dimensions(workspace)
  card = <<~HTML
    <!-- #{CGI.escapeHTML(workspace)} -->
    <button type="button" class="gif-gallery-item" aria-describedby="gif-copy-description">
      <span class="gif-gallery-image">
        <img src="#{image_url}" alt="#{CGI.escapeHTML(description)}" width="#{width}" height="#{height}">
      </span>
      <span class="gif-gallery-title">■ #{CGI.escapeHTML(title)}</span>
    </button>
  HTML
  indent = lines[marker][/\A[ \t]*/]
  newline = lines[marker].end_with?("\r\n") ? "\r\n" : "\n"
  lines.insert(marker + 1, *card.lines.map { |line| indent + line.chomp + newline }).join
end

def update_dimensions(lines, range, gallery, image, workspace)
  width, height = gif_dimensions(workspace)
  attributes = image[:attributes].gsub(HTML_ATTRIBUTE) do |attribute|
    %w[width height].include?(Regexp.last_match(1).downcase) ? '' : attribute
  end
  gallery[image.begin(0)...image.end(0)] = "#{image[0][0, 4]} width=\"#{width}\" height=\"#{height}\"#{attributes}>"
  lines[range] = [gallery]
  lines.join
end

# Emit only the proposed HTML. The host commits it alongside the verified GIF.
workspace, title, description = ARGV
lines = $stdin.readlines
marker, range = gallery_location(lines)
gallery = lines[range].join
url = "./images/gifs/#{CGI.escapeURIComponent(workspace)}.gif"
images = gallery_images(gallery, url)
case images.size
when 0
  abort 'New cards require --title and --alt.' if [title, description].any? { |v| v.to_s.strip.empty? || v.match?(/[[:cntrl:]]/) }
  print insert_gallery_card(lines, marker, workspace, url, title, description)
when 1
  abort 'Existing cards retain their labels. Omit --title and --alt.' if title || description
  print update_dimensions(lines, range, gallery, images.first, workspace)
else
  abort "Multiple cards for #{url}."
end
