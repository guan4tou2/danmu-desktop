.PHONY: help install test test-verbose coverage run \
        docker-build docker-up docker-up-prebuilt docker-up-dev \
        docker-up-server docker-up-https docker-up-https-redis \
        docker-up-traefik docker-up-traefik-redis \
        docker-down docker-logs docker-restart docker-clean docker-pull \
        gen-certs setup-env clean lint lint-css format copy-tokens preflight

help: ## 顯示此幫助訊息
	@echo "可用指令："
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-22s\033[0m %s\n", $$1, $$2}'

install: ## 安裝依賴
	cd server && uv sync

test: ## 執行測試
	cd server && PYTHONPATH=.. uv run python -m pytest

test-verbose: ## 執行測試（詳細輸出）
	cd server && PYTHONPATH=.. uv run python -m pytest -v

coverage: ## 執行測試並產生覆蓋率報告
	cd server && PYTHONPATH=.. uv run coverage run -m pytest
	cd server && uv run coverage report -m
	cd server && uv run coverage html
	@echo "HTML 覆蓋率報告：server/htmlcov/index.html"

run: ## 啟動伺服器（開發模式）
	@echo "啟動 HTTP + WebSocket(/ws) 伺服器..."
	@cd server && PYTHONPATH=.. uv run python -m server.app

docker-build: ## 建置 Docker image（從 source）
	docker compose build

docker-up: ## 啟動容器（HTTP 模式，dev only — desktop client 不可用，從 source build）
	docker compose --profile http up -d --build

docker-up-prebuilt: ## 啟動容器（HTTP 模式，dev only — desktop client 不可用，使用預建 image）
	docker compose --profile http up -d --no-build

docker-up-dev: ## 啟動容器（開發模式，熱重載；dev only — desktop client 不可用）
	docker compose --profile http -f docker-compose.yml -f docker-compose.dev.yml up -d

docker-up-https: ## 啟動容器（HTTPS 自簽憑證 — v5.0.0+ 推薦預設）
	docker compose --profile https up -d

docker-up-https-redis: ## 啟動容器（HTTPS + Redis rate limiter）
	docker compose --profile https --profile redis up -d

docker-up-server: ## 僅啟動 server 容器（外部反代場景，如 Caddy/nginx 已處理 TLS）
	docker compose up -d server

docker-up-traefik: ## 啟動容器（Traefik + Let's Encrypt，需設定 DOMAIN 和 ACME_EMAIL）
	@mkdir -p traefik
	@touch traefik/acme.json && chmod 600 traefik/acme.json
	docker compose --profile traefik up -d

docker-up-traefik-redis: ## 啟動容器（Traefik + Redis）
	@mkdir -p traefik
	@touch traefik/acme.json && chmod 600 traefik/acme.json
	docker compose --profile traefik --profile redis up -d

docker-pull: ## 拉取預建 image（需先在 .env 設定 DANMU_IMAGE）
	docker compose pull server

docker-down: ## 停止容器
	docker compose down

docker-logs: ## 查看 Docker 日誌
	docker compose logs -f

docker-restart: ## 重啟容器
	docker compose restart

docker-clean: ## 清理 Docker 資源（含 volumes）
	docker compose down -v
	docker system prune -f

gen-certs: ## 手動產生自簽 SSL 憑證（docker-up-https 會自動產生，通常不需要）
	@bash scripts/gen-self-signed-cert.sh $(if $(DOMAIN),$(DOMAIN),localhost)

setup-env: ## 建立 .env 檔案
	@if [ ! -f .env ]; then \
		cp .env.example .env; \
		pw=$$(openssl rand -hex 12); \
		sed -i.bak "s/^ADMIN_PASSWORD=.*/ADMIN_PASSWORD=$$pw/" .env && rm -f .env.bak; \
		echo "已建立 .env 檔案，ADMIN_PASSWORD 設為隨機值（見 .env，可自行修改）"; \
	else \
		echo ".env 檔案已存在"; \
	fi

clean: ## 清理暫存檔案
	find . -type d -name __pycache__ -exec rm -r {} + 2>/dev/null || true
	find . -type f -name "*.pyc" -delete
	find . -type f -name "*.pyo" -delete
	find . -type d -name "*.egg-info" -exec rm -r {} + 2>/dev/null || true
	find . -type d -name ".pytest_cache" -exec rm -r {} + 2>/dev/null || true

lint: ## 執行程式碼檢查
	cd server && uv run flake8 . --exclude=.venv,__pycache__,*.pyc

preflight: ## 推送前跑 CI 的檢查（約 2 分鐘）；FULL=1 加跑 pytest 與瀏覽器測試
	scripts/preflight.sh

lint-css: ## 檢查 CSS token 紀律：裸 hex / 可 token 化 px / 裸 rgba / 離格間距 / 主題盲色（對照 scripts/css-token-baseline.json）
	node scripts/check-css-tokens.test.mjs
	node scripts/check-css-tokens.mjs

format: ## 格式化程式碼
	cd server && uv run black . --exclude="/(\.venv|__pycache__)/"

copy-tokens: ## 重建 server static tokens.css symlink 指向 shared/tokens.css
	ln -sf ../../../shared/tokens.css server/static/css/tokens.css
