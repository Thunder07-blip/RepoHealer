FROM ubuntu:22.04
ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update && apt-get install -y \
    python3.11 python3-pip python3.11-venv git curl && \
    ln -sf /usr/bin/python3.11 /usr/bin/python3 && \
    pip install --upgrade pip
RUN pip install flake8 autopep8 mypy pytest pytest-cov
RUN useradd -m -s /bin/bash sandbox_user
USER sandbox_user
WORKDIR /workspace
CMD ["/bin/bash"]
