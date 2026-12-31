# Multiplayer virtual laboratories

## Product behavior
- Every supported lab and experiment uses a shared room keyed by its lab and experiment identifiers.
- A room has a hard capacity of four concurrent participants.
- Room allocation is performed by the database RPC `join_virtual_lab_room`; a client-side counter is never trusted to enforce capacity.
- A fifth student is allocated to another room for the same experiment rather than being admitted to a full room.
- Participants use a private Supabase Realtime topic named `lab-room:<room UUID>`.
- Realtime policies allow only current room members to send/receive room messages.
- Clients must heartbeat while connected and call `leave_virtual_lab_room` on explicit exit. A stale member is reclaimed after 90 seconds without heartbeat.
- Rooms expire after two hours and are not reused after expiry.

## Supported lab keys
`chemistry`, `physics`, `biology`, `anatomy`, `general-science`, `models-3d`.

Other curriculum subjects should map to the appropriate lab and have their own experiment key, rather than creating a separate multiplayer implementation.

## Required client integration
1. Require an authenticated student account before joining.
2. Call `join_virtual_lab_room(lab_key, experiment_key)`.
3. Subscribe to the private Realtime topic with Presence and Broadcast enabled.
4. Publish player pose at a throttled rate; interpolate remote players locally.
5. Broadcast experiment input changes as validated events, with the simulation state authoritative in the experiment logic.
6. Heartbeat periodically (for example, every 25 seconds), then unsubscribe and call the leave RPC.
7. Show room occupancy (1/4 through 4/4), participant names/avatars, connection state, and a full-room message.

## Safety and reliability notes
- Do not send secrets or answer keys through Realtime.
- Do not trust client-supplied occupancy, scores, or scientific outcomes.
- The database RPC serializes room allocation and enforces the four-member limit under concurrent joins.
- Validate event payload size, experiment-specific ranges, and event rates in the client/server simulation layer.
- Before production use, test concurrent joins, stale-session recovery, reconnects, and Realtime authorization in a non-production Supabase project.

## Deployment
Apply migration `202612310004_multiplayer_virtual_labs.sql` after the existing migrations. The SQL establishes secure room allocation and private channel authorization; the Next.js client still needs to connect the game world and each experiment to these RPCs and Realtime events.


## Visual quality target
- The art direction target is a polished, game-like 3D science lab: cohesive environment geometry, detailed equipment, physically plausible materials, baked/real-time lighting where affordable, soft shadows, ambient occlusion where supported, and readable interaction cues.
- Reference images are a visual target, not a guarantee of pixel-identical output. Build original assets and layouts that match the intended quality level without copying proprietary game assets.
- Provide adaptive quality tiers for mobile, tablet, and desktop. Preserve readable interfaces and stable frame rate before enabling expensive effects.
- Replace placeholder primitive geometry in the current world hub with designed environment assets, detailed avatar rigs, animation states, collision boundaries, and accessible movement controls.

## Instructor demonstration display
- Every experiment room should contain a large in-world interactive display, positioned as a physical screen on a lab wall or demonstration station.
- Students can approach and activate the display; an accessible UI opens the teacher's lesson video in a large player without leaving the shared room.
- The video should be selected/managed by the teacher for that specific course/experiment, with title, short description, captions where available, and playback controls.
- The teacher video is explanatory support; it must not replace the interactive experiment. Students can pause/close the screen and continue manipulating the simulation.
- In multiplayer rooms, each student's screen playback is personal by default so one student's pause/seek does not disrupt the others. A teacher-led synchronized playback mode can be a later explicit option.
- Do not invent video URLs or show unrelated placeholder videos. If no teacher video is assigned, show a clear "شرح المدرس لم يُضف بعد" state and keep the simulation available.
- Video access must follow the same course entitlement rules as the lesson/course. Do not expose private storage URLs or paid content to unauthorized users.
- Store video metadata against the experiment/course (provider or storage asset ID, title, captions, visibility); use a supported player/embed strategy and validate allowed providers/URLs.


## Teacher video assignment implementation
- Migration `202612310005_experiment_teacher_videos.sql` creates the course-to-experiment assignment table after migrations 001–004.
- Teachers assign an existing video lesson from one of their courses to a supported experiment in the teacher dashboard.
- The experiment page queries only assignments visible under `public.has_course_access`; paid-course entitlement remains enforced by database RLS.
- Private `storage://course-videos/...` assets are opened with short-lived signed URLs after the storage access policy authorizes the request. YouTube and Vimeo links use privacy-enhanced embeds; other HTTPS URLs open as links unless they are direct supported video files.
- The experiment page now has a screen-style teacher-video panel and modal player. Each student's playback state is local to that browser session.

## Remaining world integration
The screen-style player is currently integrated into the experiment page, not yet modeled as a walk-up physical screen inside a fully built 3D experiment room. The world hub still routes to experiment pages; room interiors, avatar presence, synchronized experiment state, and in-world screen interaction remain implementation work. Do not describe multiplayer as live until the client Presence/Broadcast integration and end-to-end tests are complete.
