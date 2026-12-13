# V11 update
Restores the missing Human Side portrait, replaces the globe with an animated engineering operating model, and starts muted video playback when 55% visible. Video pauses when leaving view; native controls permit sound. Reduced-motion preference disables autoplay and diagram animation.

# V10 — Hero and career layout correction

Removed the oversized decorative name, kept the existing leadership headline and portrait. Rebuilt selected experience into explicit preview and list columns; on mobile they stack. Previous/next buttons now select entries instead of scrolling a non-scrollable rail. Existing media and integrations are unchanged.

# Peter Davisson — V5
Static Next.js App Router starter, with a self-contained HTML preview supplied separately. Run Node 22, `npm install`, `npm run dev`, then `npm run build` to export `out/`. Dependency installation and production build have not been verified in this environment. The current React page wraps shared static markup with client-side interactions; a full typed component migration is outstanding.

GitHub Pages: select GitHub Actions as source; configure NEXT_PUBLIC_BASE_PATH repository variable to /repository-name for project hosting, or blank for custom domain. GitLab: review included CI configuration and set NEXT_PUBLIC_BASE_PATH as appropriate. Set DNS and HTTPS after choosing domain. No site has been deployed.

Features: sticky image and graphic, scrolling chapters, animated ticker and progress, three themes, capability briefing text download, 90-day strategy selector, local keyword career search, architecture explorer, local inquiry download. Reduced motion disables animated effects. Portrait is AI-assisted; approve likeness before publication. Professional statements and career summaries require review against master resume.

Contact: preview intentionally downloads inquiry locally. Worker starter validates fields and Turnstile token, sends notification to owner via SendGrid. Before enabling: configure SITE_ORIGIN, FROM_EMAIL, OWNER_EMAIL, TURNSTILE_SECRET, SENDGRID_API_KEY as server-side variables/secrets; verify sender; configure rate limiting; add Turnstile widget and token to frontend; set endpoint in app/page.jsx (and public/config.js for standalone). No live mail has been sent. Automatic recruiter acknowledgments, scheduling, analytics, LLM assistant, PDF/resume downloads, articles/RSS, globe and video remain outstanding. Never commit API secrets. Review privacy and retention before collecting inquiries.

## V6
Removes monogram artwork, adds pinned portrait, horizontal career rail, interactive canvas globe, and draft editorial perspectives. The globe is illustrative. External email, AI, scheduling, analytics, video and verified resume remain unconfigured. The Next.js build is not verified.

## V7
Transparent WebP cutouts, mirrored human-side portrait, contain-based head-safe framing and theme-aware colored typography. Leadership uses an existing gesturing portrait; new pointing pose and smile are pending.

## V8
Replaces all three section portraits with approved AI-assisted transparent source images, encoded losslessly as WebP. Preserves V7 typography and palette; removes excess image padding. Adds self-reported Active Secret Clearance, CSPO and CompTIA Security+ to hero, credential section, career search and briefing downloads. Verify credential status before public release. No external integration changes.


## V9
Original Dennis-inspired editorial motion: layered hero, mirrored approved V8 portrait, transparent cutouts, curved divider, pinned photography, selectable career rows with abstract sector art, magnetic buttons. Native CSS and requestAnimationFrame; no GSAP dependency. Retains V8 credentials and local recruiter tools. Run npm install and npm run dev; npm run build exports out/. External email/AI/scheduling remain unconfigured.

### Executive showcase (included)
Meet Peter sits between the hero and Leadership Lens. The original 63-second 1920×1080 H.264/AAC video (6,627,871 bytes) is bundled at `public/media/showcase.mp4`; the poster is an actual frame at 8 seconds. No external media service required. Native controls, inline playback and preload=none are enabled; no autoplay. Optional NEXT_PUBLIC_VIDEO_URL, NEXT_PUBLIC_VIDEO_POSTER and NEXT_PUBLIC_VIDEO_CAPTIONS can override media defaults at build time. Captions and transcript are not supplied and must be reviewed before public launch. The downloadable standalone preview embeds the video for offline playback.
