# x-cli

Post to Twitter/X from your terminal.

## Install

```bash
git clone https://github.com/josegoncalvespt/x-cli.git
cd x-cli
npm install
```

## Setup

You need a free X Developer account:

1. Go to [developer.x.com](https://developer.x.com/en/portal/dashboard)
2. Create a project and app
3. Set up **User Authentication** with **Read and Write** permissions
4. Generate your keys and tokens

Then login:

```bash
npm run dev -- login
```

You'll be prompted for 4 values from your app's "Keys and tokens" page:

- **API Key** (Consumer Key)
- **API Key Secret** (Consumer Secret)
- **Access Token**
- **Access Token Secret**

Credentials are stored locally on your machine, never in the repo.

## Usage

```bash
# Post interactively
npm run dev

# Post inline
npm run dev -- post "Hello from the terminal"

# Log out (clears stored keys)
npm run dev -- logout
```

All posts are signed with `posted from x-cli`.

## Global install

```bash
npm run build
npm link
```

Then use `x-cli` directly:

```bash
x-cli post "Hello world"
```

## License

MIT
