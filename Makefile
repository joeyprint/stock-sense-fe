include $(wildcard .env.local)
export

.PHONY: deploy

REGION := asia-southeast1
IMAGE = $(REGION)-docker.pkg.dev/$(GCP_PROJECT)/stocksense/web:$(shell git rev-parse --short HEAD)
IN_PROJECT = --project=$(GCP_PROJECT) --region=$(REGION)

deploy:  ## release the current commit to production; --no-allow-unauthenticated keeps strangers out even before IAP is on
	@test -n "$(GCP_PROJECT)" || { echo "set GCP_PROJECT in .env.local"; exit 1; }
	@test -z "$$(git status --porcelain)" || { echo "commit or stash your changes first"; exit 1; }
	gcloud builds submit --project=$(GCP_PROJECT) --tag=$(IMAGE) --quiet .
	api=$$(gcloud run services describe stocksense-api $(IN_PROJECT) --format='value(status.url)') && \
	gcloud run deploy stocksense-web $(IN_PROJECT) --image=$(IMAGE) --quiet \
		--service-account=stocksense-web@$(GCP_PROJECT).iam.gserviceaccount.com \
		--set-env-vars=STOCKSENSE_API_URL=$$api --set-secrets=STOCKSENSE_API_KEY=API_KEY:latest \
		--min-instances=0 --max-instances=1 --no-allow-unauthenticated
