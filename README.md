# MadLabDesign

:monkey_face: MadLabDesign

I’m a UX/UI Designer :stuck_out_tongue_winking_eye: & Front-end Developer :neckbeard: from Cape Town.

15 years of experience facilitating cutting-edge engineering solutions with a wide range of e-commerce application and technology skills.

As a UI Developer I understand  the bigger picture; I design the organizational structure behind a website and make certain interactive components of a site can be achieved. Extensive expertise in large system architecture development and administration, as well as network design and configuration.

## Contact form

The contact forms email hello@madlab.design through [Web3Forms](https://web3forms.com).

1. Enter hello@madlab.design on web3forms.com to get a free access key (it arrives by email).
2. Create `.env.local` (git-ignored) with `VITE_WEB3FORMS_KEY=<your key>`.
3. For the live site, set the same variable before `npm run deploy:ftp`, because the key is baked in at build time.

Spam protection: a hidden honeypot field, a minimum fill time, a link-stuffing check and Web3Forms' own filtering. You can also switch on hCaptcha in the Web3Forms dashboard.

## Deploying

The live site is the Vite build (`build/`), uploaded over FTPS to `public_html/` by [deploy/lftp.sh](deploy/lftp.sh). The FTP login comes from your own lftp setup (`~/.netrc` or an lftp bookmark), never from this repo.

```bash
npm run deploy:ftp:dry                 # show what would be uploaded, change nothing
npm run deploy:ftp                     # build, then upload new and changed files
sh deploy/lftp.sh --delete --dry-run   # show what would be REMOVED from the server
sh deploy/lftp.sh --delete             # remove server files that are not in build/
```

- A normal deploy never deletes. Old hashed files in `assets/` stay on purpose, so pages a visitor already has open keep working. Pages you remove from the site also stay live until you prune with `--delete`, so read its dry run first.
- `.well-known/`, `cgi-bin/` and `.DS_Store` are never uploaded or deleted.
- `public/.htaccess` is part of the build. It redirects http to https and sets caching and security headers. [deploy/nginx.conf](deploy/nginx.conf) is the same setup for nginx.
