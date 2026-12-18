.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1849 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1849 demo
grafico:
	./bin/ara1849 grafico assets/grafico.svg
serve:
	./bin/ara1849 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1849 grafico /tmp/ara1849-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1849-grafico-check.svg
	./bin/ara1849 demo > /dev/null
	./bin/ara1849 compare exemplo/offers.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
