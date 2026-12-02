# 0015: Solid 3D scenes in the expertise tiles

Status: Built on `feature/expertise-3d`. Awaiting approval to merge into `main`.
Replaces the line drawings of decision 0013.

## Decision

- Each expertise tile shows a small solid scene built from CSS boxes, discs and
  billboards in real 3D (`transform-style: preserve-3d`). No library, no image,
  no WebGL.
- Scenes turn towards the pointer, rise apart on hover and drift slowly. Motion
  stops for reduced motion. All sizes use container units, so a scene scales with
  its tile.
- Scenes are decorative (`aria-hidden`); each tile's text is unchanged.
- The line drawings and the script that traced them are removed.
