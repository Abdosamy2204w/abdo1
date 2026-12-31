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
