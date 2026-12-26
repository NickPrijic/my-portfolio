# my-portfolio

Windows 98–style static portfolio, published from `main` via GitHub Pages.

## Writing / Thoughts

Nick edits posts in Sanity Studio for project `yj5sya5j` / dataset `production`. Studio: [https://nickprijic.sanity.studio/](https://nickprijic.sanity.studio/) ([manage](https://www.sanity.io/manage/project/yj5sya5j)).

### Inline video block (`blockContent`)

The Thoughts frontend supports inline video blocks in `post.body` with `_type: "video"`.

Add this member to `blockContent.of` in Sanity Studio:

```js
{
  name: 'video',
  title: 'Video',
  type: 'object',
  fields: [
    {
      name: 'file',
      title: 'Video file',
      type: 'file',
      options: { accept: 'video/mp4,video/webm' },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'caption',
      title: 'Caption',
      type: 'string',
    },
    {
      name: 'poster',
      title: 'Poster image',
      type: 'image',
      options: { hotspot: true },
    },
  ],
  preview: {
    select: {
      title: 'caption',
      filename: 'file.asset.originalFilename',
      media: 'poster',
    },
    prepare({ title, filename, media }) {
      return {
        title: title || filename || 'Inline video',
        subtitle: 'Video',
        media,
      };
    },
  },
}
```

Portable Text block payload example:

```json
{
  "_type": "video",
  "_key": "pool-clip-1",
  "file": {
    "_type": "file",
    "asset": {
      "_type": "reference",
      "_ref": "file-<assetId>-mp4"
    }
  },
  "caption": "Optional caption text"
}
```

### Horizontal divider block (`blockContent`)

The Thoughts frontend supports horizontal divider blocks in `post.body` with `_type: "divider"` (rendered as a Win98-styled `<hr class="post-divider">`).

Add this member to `blockContent.of` in Sanity Studio:

```js
{
  name: 'divider',
  title: 'Divider',
  type: 'object',
  fields: [
    {
      name: 'style',
      title: 'Style',
      type: 'string',
      initialValue: 'default',
      hidden: true,
    },
  ],
  preview: {
    prepare() {
      return { title: 'Horizontal divider' };
    },
  },
}
```

Portable Text block payload example:

```json
{
  "_type": "divider",
  "_key": "div00p"
}
```
