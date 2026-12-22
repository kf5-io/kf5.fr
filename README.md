# kf5.fr

**[kf5.fr](https://kf5.fr)** : portfolio de KF5. Next.js, React, Tailwind et Motion, exporté en site statique.

```sh
bun install
bun run dev      # http://localhost:3000
bun run build    # site statique dans out/
```

- Textes de l'accueil : `app/components/*`
- Projets : un fichier par projet dans `content/projects/`
- Images : `public/`

## En ligne

PM2 lance `server.mjs` (Bun, port local 3004) et `deploy/autodeploy.sh`, qui recompile à chaque commit sur `main`. Apache publie le tout sur kf5.fr.

```sh
bash deploy/build.sh
pm2 start ecosystem.config.cjs && pm2 save
```

## Origine et licence

Basé sur [vincelinise.com](https://github.com/ecnivtwelve/vincelinise.com) de Vince Linise, modifié par KF5 à partir de décembre 2026 : textes, images, projets, carte, suppression des articles et des vidéos, export statique. Sous licence [GPL-3.0](LICENSE), comme l'original.
