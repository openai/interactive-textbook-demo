https://github.com/openai/interactive-textbook-demo/assets/5464875/02abe187-2357-49f1-a9bb-cb8e800f1fb6

# Interactive textbook demo

This repository contains the code for an interactive textbook demo that showcases how OpenAI's technologies can be used to make it more accessible to people with visual disabilities or language and learning barriers.


## Development

Copy `.env.example` to `.env.local`. Set `OPENAI_API_KEY` to a [project API key](https://platform.openai.com/api-keys).

Explain, Translate and Describe Image used models that have shut down. Set `OPENAI_CHAT_MODEL` to a model your project can use with streaming Chat Completions. To describe images, the model must also accept JPEG input. Check the [listed replacements](https://developers.openai.com/api/docs/deprecations#migration-guidance) and [pricing](https://developers.openai.com/api/docs/pricing) before choosing. Restart the app, then try one passage and one image with that key. The app sends no Chat requests until you choose a model.

Read aloud uses `tts-1`, scheduled to shut down on January 6, 2027. Its listed replacement, `gpt-realtime-2.1-mini`, requires the Realtime API. You can't use it on `/v1/audio/speech`. See the [Speech migration guide](https://developers.openai.com/api/docs/guides/text-to-speech).

Install dependencies:
```
npm install
```

Run development environment:
```
npm run dev
```

## Using the `trufflehog` Pre-Commit Hook
This repository includes a pre-commit hook that uses the `trufflehog` tool to scan your code for secrets before each commit. This helps prevent secrets, such as API keys and passwords, from being accidentally committed to the repository.

### Prerequisites
Install `pre-commit` by running:
```bash
pip3 install pre-commit
```
Before you can use the `trufflehog` pre-commit hook, you need to have the `trufflehog` tool installed. You can install it using the following command:
```bash
brew install trufflehog
```
Once you have both tools installed, you can run `pre-commit install` to install the pre-commit hooks in your repository:

### Using the Pre-Commit Hook
Once you have the `trufflehog` tool installed and have added the patterns you want to search for (OAI keys added by default), you can use the pre-commit hook to automatically scan your code before each commit. To use the pre-commit hook, simply run the `git commit` command as you normally would. 

The `trufflehog` tool will automatically scan your code for secrets and reject the commit if any are found. If any secrets are found, you will be prompted to remove them before trying.
