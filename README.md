# NotEnoughMinerals

Source of the NotEnoughMinerals blog by tuxo83: free tools, access to your own data, and digital freedom.

Built with [Hugo](https://gohugo.io/) and the [PaperMod](https://github.com/adityatelange/hugo-PaperMod) theme; published by GitHub Pages on every push to `main`.

## Write locally

```sh
git clone --recurse-submodules https://github.com/tuxo83/notenoughminerals.git
cd notenoughminerals
git config core.hooksPath hooks          # checks before each commit and push
git config nem.guard /path/to/guard.sh    # the private leak guard (its word lists are names: never in this repo)
hugo server -D
```
