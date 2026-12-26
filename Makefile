.PHONY: server frontend dev

server:
	go run cmd/graphqlServer/main.go

frontend:
	cd frontend && pnpm run dev

dev:
	$(MAKE) -j 2 server frontend

gqlGen:
	go generate ./gqlGen.go

.PHONY: check
# Every fast check: lint, format, types and unit tests, frontend and Go. No Docker.
# Fix lint and format problems with: cd frontend && pnpm check --write
check:
	cd frontend && pnpm exec biome check && pnpm exec tsc && pnpm test
	go vet ./...
	go test ./...
.PHONY: e2e e2e-up e2e-down

# End-to-end tests against two disposable qBittorrent containers (needs Docker).
# Tears the stack down even when the tests fail.
e2e:
	./frontend/e2e/scripts/stack.sh up; \
	status=$$?; \
	if [ $$status -eq 0 ]; then (cd frontend && pnpm exec playwright test); status=$$?; fi; \
	./frontend/e2e/scripts/stack.sh down; \
	exit $$status

# Keep the stack running for repeated or Qure runs: make e2e-up, run tests, make e2e-down.
e2e-up:
	./frontend/e2e/scripts/stack.sh up

e2e-down:
	./frontend/e2e/scripts/stack.sh down
