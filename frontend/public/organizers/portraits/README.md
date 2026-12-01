# Organizer portraits

This folder contains the images used for organizer profile cards. The roster
and each image's public path are listed in
[`OrganizerTeamData.ts`](../../../app/components/Navbar/OrganizerTeamData.ts).

## Change a portrait

Replace the image file while keeping its filename and format. The existing
roster entry will continue to use it; no code change is needed.

## Add a portrait

1. Add the image to this folder with a descriptive, kebab-case filename.
2. In `app/components/Navbar/OrganizerTeamData.ts`, add a member to the appropriate
   roster and set `portrait` to its public path:

   ```ts
   portrait: "/organizers/portraits/alex-example.svg",
   ```

Use the path from `/organizers/...`, not a filesystem path. The image file is
served from `public/`, so a file at
`public/organizers/portraits/alex-example.svg` uses the path above.

## Remove a portrait

Remove the member from its roster in `OrganizerTeamData.ts` first. Only delete the
image file after confirming no other roster entry uses its path.

Portraits may use SVG or raster image formats. Keep the public path and file
extension in sync with the image file.
