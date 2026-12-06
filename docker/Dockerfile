# Render toolchain only (Node + Playwright + ffmpeg + python/numpy + whisper.cpp). Claude Code itself runs on the host.
FROM node:22-bookworm
ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update && apt-get install -y --no-install-recommends \
      ffmpeg python3 python3-numpy build-essential cmake git curl ca-certificates fonts-noto fonts-noto-color-emoji \
    && rm -rf /var/lib/apt/lists/*
RUN npm i -g playwright@1.65.1 && npx playwright install --with-deps chromium
# whisper.cpp -> whisper-cli
RUN git clone --depth 1 https://github.com/ggml-org/whisper.cpp /opt/whisper.cpp \
    && cmake -S /opt/whisper.cpp -B /opt/whisper.cpp/build -DCMAKE_BUILD_TYPE=Release -DGGML_NATIVE=OFF \
    && cmake --build /opt/whisper.cpp/build -j --target whisper-cli \
    && cp /opt/whisper.cpp/build/bin/whisper-cli /usr/local/bin/
# Same paths as on the host, so every command in the skills works unchanged inside the container
RUN mkdir -p /root/Desktop /root/.claude \
    && ln -s /work /root/Desktop/Golden_Deer_Creations \
    && ln -s /work/skills /root/.claude/skills \
    && ln -s /work/models /root/.whisper-models
ENV NODE_PATH=/usr/local/lib/node_modules
WORKDIR /work/shorts
CMD ["bash"]
