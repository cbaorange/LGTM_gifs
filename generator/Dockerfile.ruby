FROM docker.io/library/ruby:3.4.13-slim-bookworm@sha256:b9ca1b2b1f19a50b4f496c5c3af813151dd03a19ee053c157c4ee569c1e581bb AS ruby
FROM lgtm-gifs-generator:local

COPY --from=ruby /usr/local/bin/ruby /usr/local/bin/ruby
COPY --from=ruby /usr/local/lib/libruby.so.3.4.13 /usr/local/lib/libruby.so.3.4
COPY --from=ruby /usr/local/lib/ruby /usr/local/lib/ruby

USER root
RUN ldconfig && ruby -rcgi -roptparse --version
USER pwuser
