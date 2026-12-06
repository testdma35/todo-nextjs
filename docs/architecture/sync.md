# Sync architecture

How the todo app keeps every tab and device in step.

## Overview

The client writes optimistically and the server confirms.

## Local store

Each tab keeps a local copy of the list in IndexedDB.

### Indexes

Todos are indexed by list and by sort order.

## Mutators

Every write is a named mutator that runs twice: once locally, once on the server.

### Create

Adds a todo at the end of the list.

### Update

Changes the text or the completed flag.

### Delete

Removes a todo; the server keeps a tombstone.

## Pull

The client asks for everything after its last cookie.

## Push

Pending mutations are sent in order, at most 100 per request.

## Poke

The server pokes connected clients after each push.

## Conflicts

The server's order wins; clients rebase their pending work.

## Offline

Writes queue locally and replay when the connection returns.

## Testing

Run two tabs side by side and toggle the network.
