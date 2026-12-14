# RepoSweep

Review a batch of personal GitHub repositories, then archive or delete them with a single typed confirmation. English and Spanish. No build step, dependencies or analytics in the HTML files.

[Try the sandbox](https://reposweep.foamy-grape-5171.chatgpt.site) · [Download ZIP](https://github.com/angelzer0/RepoSweep/archive/refs/heads/main.zip)

## Start with the sandbox

Open index.html to try the workflow offline. The sandbox only uses fictional repositories. Try filtering by fork status, last update, language or stars. Selection persists across filters. Review the full list, including any hidden rows. Refresh to restore the examples.

## Work with your own repositories

1. Download, unzip and inspect RepoSweep.html. Open that file locally in a modern browser.
2. Choose Connect GitHub. Create a one-day fine-grained personal access token for **only the intended repositories** on your own account. GitHub requires Administration (read and write) for deletion. This permission allows other administrative changes too.
3. Paste it only into the local file. The app keeps the token in memory and contacts api.github.com directly. Some visible public repositories may be outside the token's write permissions. Organization repositories are excluded.
4. Select a few repositories, export the inventory and back up anything important. Archive if unsure. Deletion can permanently destroy data.
5. Check every name before typing the displayed phrase. Operations run sequentially. An error stops the batch without rolling back earlier successes. Refresh to check the actual state before retrying.
6. Disconnect and revoke the token in GitHub settings. Switching language also disconnects.

## Optional Git backup

Export JSON saves an inventory only. To create Git mirrors, use Node.js 20+ and Git with your own GitHub access. Review the exported file, then run the following in the extracted folder with the correct path to your inventory.

~~~sh
node backup.mjs reposweep-inventory.json
~~~

Keep the inventory and mirrors together in a secure place. Verify that each expected repository is present before proceeding. A mirror includes Git history and refs. Issues, discussions, settings, release assets, submodule content and Git LFS objects require separate backups. The helper uses your existing Git authentication independently of the HTML app.

## Español

Prueba la demo con datos ficticios en index.html. Para gestionar tus repositorios personales, abre RepoSweep.html en local y conecta un token temporal de alcance limitado. La selección se mantiene al filtrar. Revisa todos los nombres antes de confirmar. El JSON contiene solo el inventario. El script opcional crea copias Git sin incidencias, adjuntos ni objetos LFS. Si falla una operación, comprueba los resultados en GitHub antes de repetirla. Desconecta y revoca el token al terminar.

## Status

Early release. Batch behavior has been tested with simulated API responses. Start with disposable repositories. Never include tokens or private inventory files in issues.

MIT licensed. Independent project, unaffiliated with GitHub.
