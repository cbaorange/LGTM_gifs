FROM mcr.microsoft.com/playwright:v1.66.0-noble@sha256:34fd38488e4367bb217f88795119f8f07eb2822ee8684d7f24d3430945319bbe AS playwright-base

FROM playwright-base AS ffmpeg-build

# Pin the Ubuntu packages used by the build toolchain to one archive snapshot.
RUN apt-get update --snapshot 20261211T000000Z \
    && apt-get install -y --no-install-recommends --snapshot 20261211T000000Z \
        gcc libc6-dev make zlib1g-dev

ADD --checksum=sha256:a7a5c7219a9232e2017f7584922b50e96c1d6d7b55737184f94e394a229d13c7 \
    https://ffmpeg.org/releases/ffmpeg-9.1.tar.gz /tmp/ffmpeg.tar.gz

WORKDIR /tmp/ffmpeg
# Only build the components needed to convert local PNG frames to GIF.
RUN tar -xzf /tmp/ffmpeg.tar.gz --strip-components=1 \
    && ./configure \
        --disable-autodetect --disable-doc --disable-everything \
        --disable-ffplay --disable-network --disable-x86asm \
        --enable-zlib --enable-swscale \
        --enable-protocol=file --enable-demuxer=image2,gif --enable-muxer=gif \
        --enable-decoder=png,gif --enable-encoder=gif --enable-parser=gif \
        --enable-filter=format,palettegen,paletteuse,scale,split \
    && make -j"$(nproc)" ffmpeg ffprobe

FROM playwright-base

WORKDIR /app
COPY --from=ffmpeg-build /tmp/ffmpeg/ffmpeg /tmp/ffmpeg/ffprobe /usr/local/bin/
COPY --from=ffmpeg-build /tmp/ffmpeg/COPYING.LGPLv2.1 /usr/local/share/doc/ffmpeg/COPYING.LGPLv2.1
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund

USER pwuser
