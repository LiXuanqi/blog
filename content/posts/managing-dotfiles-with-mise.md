---
title: "How I Manage My Dotfiles Across macOS and Linux with mise"
date: 2026-12-28
description: "I use mise to share my shell setup across macOS and Linux. It also remembers which font I need for those little icons in my terminal."
tags: ["mise", "Dotfiles", "Developer Tools"]
audience_level: beginner
visible: true
---

I want to spend part of my holiday break working on a few side projects. Before I get started, I’d like to do a clean install of macOS on my personal MacBook.

I’m pretty sure I can reinstall macOS faster than I can remember everything I did to get my terminal the way I like it.

Take `ls`. Mine’s an alias for [eza](https://github.com/eza-community/eza). To get the little icons next to my filenames, I need the alias in `~/.zshrc`, eza itself and a font whose name I can never remember.

I’ve tried a few ways to save myself the trouble of figuring all this out again.

| Approach                                                                           | What I liked                                                       | What I still had to do                                 |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------ |
| [Bare Git repo](https://www.atlassian.com/git/tutorials/dotfiles)                  | I could edit `~/.zshrc` and commit it directly.                    | Remember to install the programs my aliases used.      |
| [Nix and Home Manager](https://github.com/LiXuanqi/nix-config/blob/main/flake.nix) | I could pin package versions and configure my whole Linux desktop. | Maintain a Nix configuration for both NixOS and macOS. |
| [chezmoi](https://www.chezmoi.io/)                                                 | I could preview every file it would change.                        | Manage packages and development tools separately.      |

## Why mise?

[Mise](https://mise.jdx.dev/getting-started.html) manages development tools and their versions. I was already using it to switch versions of Node.js as I moved between projects. While setting up this blog locally, I came across [`mise bootstrap`](https://mise.jdx.dev/bootstrap.html).

Until then, I’d kept a list of Homebrew packages in a Brewfile. With `mise bootstrap`, I could install eza, copy my `.zshrc` into place and install Node.js in one go. I could even keep my favorite part of chezmoi and preview the changes first.

I did wonder how much I’d miss being able to pin everything with Nix. The packages that generate my résumé for this blog require Node 24 or newer, so I’m pretty particular about which version of Node I get. If I end up with a slightly newer version of eza over the holidays, I doubt I’ll notice.

## How I organize my dotfiles

I put together [a small starter (ZIP)](/mise-dotfiles-starter.zip) from [my dotfiles](https://github.com/LiXuanqi/dotfiles). If you’re following along, unzip it and put the `dotfiles` folder at `~/dev/dotfiles`. The script and the paths below assume it lives there.

```text
dotfiles/
├── mise/
│   ├── miserc.toml
│   ├── config.toml
│   ├── config.macos.toml
│   └── config.linux.toml
├── shared/
│   ├── zshrc
│   └── gitconfig
└── setup.sh
```

A project can have its own `mise.toml`. I’d like my aliases to work even in my Downloads folder, so I keep the instructions for setting up my shell in my personal config, `~/.config/mise/config.toml`.

How does that file get there? [`setup.sh`](https://github.com/LiXuanqi/dotfiles/blob/main/setup.sh) creates symlinks in `~/.config/mise/` pointing back to the four TOML files above. I edit them in the repo and mise sees the changes the next time I run it.

The files in `shared/` work a little differently. I’ve asked mise to **copy** them into my home directory. That distinction trips me up occasionally.

## What’s in my config?

Here’s the entire `mise/config.toml` from the starter. I trimmed [mine](https://github.com/LiXuanqi/dotfiles/blob/main/mise/config.toml) down a bit. I doubt you want all my Emacs Lisp files.

```toml
[tools]
node = "24"
pnpm = "10"

[bootstrap.packages]
eza = "latest"
fzf = "latest"
gh = { names = { pacman = "github-cli" } }

[dotfiles]
"~/.zshrc" = { source = "~/dev/dotfiles/shared/zshrc", mode = "copy" }
"~/.gitconfig" = { source = "~/dev/dotfiles/shared/gitconfig", mode = "copy", permissions = "0600" }
```

- [`[tools]`](https://mise.jdx.dev/dev-tools/) gives me Node 24 and pnpm 10 by default. A project can pick different versions.
- [`[bootstrap.packages]`](https://mise.jdx.dev/bootstrap/packages/) installs missing packages through the system package manager. I had to look up `"latest"`. If I already have eza, mise leaves that version alone.
- [`[dotfiles]`](https://mise.jdx.dev/dotfiles.html) copies each file from `source` to the path on the left.

I like spelling out the destinations. Once, `chezmoi diff` showed me I was about to put a copy of the repo’s README in my home directory. Here I just leave it off the list.

Here’s how I get my `ls` back in [`shared/zshrc`](https://github.com/LiXuanqi/dotfiles/blob/main/shared/zshrc).

```zsh
if (( $+commands[mise] )); then
    eval "$(mise activate zsh)"
fi

if (( $+commands[eza] )); then
    alias ls='eza --icons=auto --group-directories-first'
    alias ll='ls -la --git'
    alias lt='ls --tree --level=2'
fi
```

The first block lets mise switch tool versions as I change directories. The second checks whether Zsh can find eza before defining the aliases. I’d still like `ls` to work if I open a terminal halfway through setting up my laptop.

## What do I share between macOS and Linux?

I used to have `"brew:eza" = "latest"` in my Mac config. When I went to install eza on Linux, I realized I could drop the `brew:` prefix and move that line into the shared config. Mise uses Homebrew on my Apple Silicon Mac and pacman on [Omarchy](https://omarchy.org/), the Arch Linux distribution I use.

I still need that extra bit on the `gh` line because Homebrew calls the GitHub CLI package `gh` and pacman calls it `github-cli`. Either way, I type `gh`.

What about the font? If I’m connected to a Linux server over SSH, it’s still the terminal on my MacBook drawing those little icons.

To keep the font on the Mac side, I put one line in `mise/miserc.toml`.

```toml
auto_env = true
```

Mise then [loads the config for the current OS](https://mise.jdx.dev/configuration/environments.html) alongside `config.toml`. The font goes in [`mise/config.macos.toml`](https://github.com/LiXuanqi/dotfiles/blob/main/mise/config.macos.toml).

```toml
[bootstrap.packages]
"brew-cask:font-jetbrains-mono-nerd-font" = "latest"
```

JetBrains Mono Nerd Font. I still have to select it in my terminal, but at least I know what to look for now.

So what’s left for Linux? My [`config.linux.toml`](https://github.com/LiXuanqi/dotfiles/blob/main/mise/config.linux.toml) has a comment and an empty `[dotfiles]` section. It used to have settings for Ghostty, Hyprland and Waybar, right down to the little power menu I’d click to shut down my computer.

I like Omarchy’s desktop. What I missed from my Mac was being able to type `lt` right after cloning a repo and see the first two levels of the directory tree. I already had that in the shared config. So I [deleted the desktop files](https://github.com/LiXuanqi/dotfiles/commit/94515f7e1ad6eb63dffafa86966dce0131950b4d).

## Trying it on your machine

On a fresh Apple Silicon Mac with Homebrew, I’d run `brew install git mise`. Omarchy already comes with Git and mise, so I’d start in Bash and run `omarchy pkg add zsh` if I needed Zsh. I used mise 2026.12.14 for this post.

I’d be happy to try someone else’s aliases. I’m a little less eager to hand over my Git config. Here’s how to try just the shell setup.

1. In `mise/config.toml`, remove the `[tools]` section and its two entries. Keep only `eza` under `[bootstrap.packages]` and only the `~/.zshrc` entry under `[dotfiles]`.
2. To skip the Mac font, remove its line from `mise/config.macos.toml`.
3. If you have a `~/.zshrc`, merge your existing settings into `shared/zshrc`. Mise replaces the whole file. The same goes for `~/.gitconfig` if you decide to keep that entry.

Now put the links in place.

```sh
cd ~/dev/dotfiles
sh setup.sh
```

If the script stops at an existing config, move that file somewhere safe and merge your settings into the corresponding file in `mise/` before retrying.

Once the links are in place, I run three checks.

```sh
mise config ls
mise dot diff
mise bootstrap --dry-run
```

On my Mac, I look for `config.toml` and `config.macos.toml` in the first command’s output. The diff shows exactly what will change in my home directory. If I’m adding a few aliases and I see half my `.zshrc` disappearing, I’ve missed something.

The last command previews the whole setup, including packages and tools. If it looks right, go ahead and apply it.

```sh
mise bootstrap
exec zsh -l
```

That second command starts Zsh in this terminal. Try `lt ~/dev/dotfiles`. You should see something very much like the directory tree at the top of this post.

## What I do most days

To keep your changes, run `git init` in `~/dev/dotfiles` and check for tokens and other private settings before committing.

I rarely run the full bootstrap after that.

| What I changed                      | What I run                             |
| ----------------------------------- | -------------------------------------- |
| An alias in `shared/zshrc`          | `mise dot diff`, then `mise dot apply` |
| A package in `[bootstrap.packages]` | `mise bootstrap packages apply`        |
| A version in `[tools]`              | `mise install`                         |

After I reinstall macOS, I’ll clone my repo into `~/dev/dotfiles` and run the same setup commands.

There’s one thing I still miss about the bare Git repo, though.

I can edit `~/.zshrc`, try a new alias in a fresh shell and see that it works. What does `git diff` show me in my dotfiles repo?

Nothing.

I edited the copy. Now I have to bring the change back to `shared/zshrc` before I run `mise dot apply` again.

The bare Git repo got that one right.
