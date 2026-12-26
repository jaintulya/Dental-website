# Portfolio design and motion

The active composition is the white and orange showcase from 36d1b4c. The thirteen business sites retain their original typography, colour and opening photographs. See DIRECTION.md for the choices considered, REVIEW.md for each route and QA.md for checks and limitations. The alternate design is saved locally in qa-output/working-portfolio-backup.

## Scroll and input

- The portfolio fan deals three photographs on entry and when using the arrows. The group turns towards the pointer. Each image links directly to a sample. Scroll folds the fan away as the project filters enter.
- Scroll timelines in app/motion.css drive individual cover treatments, opening menus, album reveals, image crops, service previews and gallery perspective. The browser owns vertical scrolling. Content remains readable when timelines are unavailable.
- studio/depth.tsx handles pointer tilt on fine pointers only. The hovered object is updated on the next animation frame and resets on exit, focus loss or a motion preference change.
- studio/model.tsx defers the 3D module until a visitor scrolls near a scene or requests it. studio/scene.ts draws a procedural model with a camera linked to viewport position. Moving back up reverses the view. Use Explore in 3D to switch to a slider and step buttons. Show original restores the photograph, plan or diagram.
- The apartment furniture settles as the view lowers. The facade assembles by floor. The tooth separates into layers. The island lighting warms towards evening. The paint panel reflects a moving light.
- Reduced motion disables CSS animation, pointer tilt and automatic scenes. Data saving and fewer than four reported CPU threads prevent automatic loading. A missing scene module or unavailable WebGL leaves the illustration in place.

## Portfolio boundary

The central identity is Tulya Jain, Full Stack Developer. The business sites are fictional samples. Their enquiries are local previews. The separate development link opens a WhatsApp draft for that specific website. There is no live business submission, account, administration or booking service.
