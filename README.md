# Event Cards Component

## How to Run the Project

Because this project uses the JavaScript `fetch()` API to load data from a local `events.json` file, it needs to be run on a local development server. For example, the VS code live server. Otherwise, CORS will block the JSON file from loading.

## Approach

- **Data Management:** Contents are stored in `events.json`. JavaScript fetches the data, loop thought events, and dynamically generates each card.
- **Styling:** Layout and spacing are managed by grids, padding and margin. Equal height cards are achieved using flex-column.

## Assumptions & Trade-offs

- **Assumptions:** Event attributes are and compulsory. Any new events will be added directly to the `events.json` file following the exact same structure.
- **Trade-off:** Adding new features requires manual updates across the stack. For example, adding an image in the future means updating every object in the JSON file and rewriting the JavaScript template to literally output the `<img>` tag. Also, because the content is rendered entirely on the client-side via JavaScript, initial page load speeds and SEO indexing will be lower than Server-Side Rendering.

**The Drupal Implementation Plan:**
1. **Content Type:** Create an `Event` content type with fields for Title, Date, Summary, and Link.
2. **View** The current JavaScript looping logic will be replaced by the Drupal Views Twig code. 