# Pi Roam Chat Annotations

Quote just the part of a Pi Roam answer you want to discuss. Select text in a finished answer and click **↩ Quote** beside the selection. The excerpt goes into your draft at the cursor, ready for your comment. Nothing is sent until you press Send.

Repeat to comment on several passages in one reply. The built-in Quote button still quotes the entire answer.

## Installation

As a Pi Roam owner, open **Plugins → Add plugin** and enter the repository URL:

```text
https://github.com/sinaptia/pi-roam-chat-annotations.git
```

Install **Chat annotations** (`sinaptia.chat-annotations`) and enable it if prompted. The plugin uses Pi Roam’s built-in Transcript plugin. No additional configuration is needed.

### Install from a local checkout

Alternatively, with Pi Roam running and its CLI on your path:

```sh
git clone https://github.com/sinaptia/pi-roam-chat-annotations.git
cd pi-roam-chat-annotations
pi-roam plugin install "$PWD"
```

For a private repository, use a GitHub account with read access. If Pi Roam cannot authenticate to GitHub directly, use the local checkout method.

## How quotes appear

- **Up to 200 characters and three lines:** an editable Markdown blockquote (`>`).
- **More than 200 characters or more than three lines:** a compact quote pill. Only the preview is shortened; the full excerpt is sent.

Selections use the rendered text, not the underlying Markdown. Keep the selection inside a single answer. Press Escape to dismiss the popup.
