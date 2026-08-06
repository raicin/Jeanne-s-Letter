# Interactive Surprise Letter

An interactive digital letter experience created as a personal side project for a friend’s first monthsary celebration.

The project transforms a traditional letter into a memorable web experience with animated decorations, a scratch-to-reveal photo, downloadable keepsakes, custom music, a spinning vinyl animation, and synchronized LRC lyrics.

It also includes a hidden letter-creation area where a user can enter a message, upload a photo, save the content, and generate a unique link that can be shared with the recipient.

---
## Table of Contents

- [Project Overview](#project-overview)
- [Main Features](#main-features)
  - [Interactive Digital Letter](#interactive-digital-letter)
  - [Cute Animations and Stickers](#cute-animations-and-stickers)
  - [Scratch-to-Reveal Photo](#scratch-to-reveal-photo)
  - [Photo Download](#photo-download)
  - [Letter Download](#letter-download)
  - [Music Player](#music-player)
  - [Custom Vinyl Animation](#custom-vinyl-animation)
  - [Song Information](#song-information)
  - [Synchronized LRC Lyrics](#synchronized-lrc-lyrics)
- [Letter Experience Flow](#letter-experience-flow)
- [Hidden Letter-Creation Area](#hidden-letter-creation-area)
- [Shareable Letter Links](#shareable-letter-links)
- [Customization](#customization)
  - [Changing the Music](#changing-the-music)
  - [Changing the Scratch-to-Reveal Image](#changing-the-scratch-to-reveal-image)
  - [Changing Stickers and Decorations](#changing-stickers-and-decorations)
- [Technology and Concepts Used](#technology-and-concepts-used)
- [LRC Lyrics Format](#lrc-lyrics-format)
- [Running the Project](#running-the-project)
- [Asset Setup](#asset-setup)
- [Core Functionality](#core-functionality)
- [Privacy and Security](#privacy-and-security)
- [Copyright and Asset Notice](#copyright-and-asset-notice)
- [My Contributions](#my-contributions)
- [What I Learned](#what-i-learned)
- [Future Improvements](#future-improvements)
- [Repository Notice](#repository-notice)
- [Author](#author)
- [License](#license)
---

## Project Overview

The Interactive Surprise Letter was created for fun after a friend asked for a unique way to celebrate their first monthsary.

Instead of sending a regular message or static image, the project presents the letter as an interactive experience that the recipient can open, explore, and save.

The experience includes:

- An animated digital letter
- Cute stickers and decorative elements
- A scratch-to-reveal photo
- An option to download the revealed photo
- An option to download and preserve the letter
- A custom spinning vinyl animation
- Background music selected by the sender
- Song title and artist information
- Time-synchronized LRC lyrics
- A hidden letter-creation area
- Unique shareable links for saved letters

The project is designed to be customizable so developers can replace the images, stickers, music, vinyl animation, lyrics, and other visual assets.

---

## Main Features

### Interactive Digital Letter

The recipient is presented with a digital letter containing a personalized message.

The letter experience may include:

- Animated opening effects
- Decorative stickers
- Floating or moving visual elements
- Custom backgrounds
- Personalized text
- Smooth transitions between sections
- Responsive behavior for different screen sizes

The design is intended to feel more personal and engaging than a standard text message.

---

### Cute Animations and Stickers

The interface uses decorative stickers and animations to create a playful and romantic presentation.

The included assets can be replaced with custom files depending on the theme of the letter.

Developers may add their own:

- PNG stickers
- GIFs
- Animated images
- Decorative icons
- Background images
- Floating elements
- Custom illustrations

The animation timing and placement can also be adjusted directly in the project code.

---

### Scratch-to-Reveal Photo

The project includes an interactive scratch-card section.

The recipient must scratch the covering layer to gradually reveal a hidden photo underneath.

This feature adds a small surprise before the image is fully displayed.

The scratch interaction can support:

- Mouse movement on desktop
- Touch gestures on mobile devices
- Progressive image revealing
- Completion detection
- A downloadable revealed image

The sender can replace the default photo with their own image.

---

### Photo Download

After revealing the hidden image, the recipient can download and save the photo.

This allows the image to be preserved as part of the celebration or memory.

The downloaded file should use the original uploaded image whenever possible rather than a lower-quality screenshot of the scratch area.

---

### Letter Download

The recipient can also download the letter to preserve the message.

Depending on the current implementation, the letter may be downloaded as:

- An image
- A generated document
- A printable page
- Another supported file format

The purpose of this feature is to allow the recipient to keep a copy of the letter even after leaving the website.

---

### Music Player

The final section includes a custom music experience.

The music player contains:

- A selected audio track
- A custom spinning vinyl animation
- The song title
- The artist’s name
- Time-synchronized lyrics

The sender or developer can replace the audio file with another supported music asset.

Music selection is currently configured directly in the project code rather than through the letter-creation area.

---

### Custom Vinyl Animation

The project uses a looping video or animation that appears as a spinning vinyl record.

The original version used a custom-made vinyl design featuring album artwork associated with the selected song.

Developers can replace this with their own:

- Vinyl video loop
- Animated album artwork
- GIF
- WebM animation
- MP4 loop
- CSS-based spinning record
- Custom record label design

The vinyl asset should be optimized so it can loop smoothly without a noticeable interruption.

---

### Song Information

Below the spinning vinyl, the interface displays information about the currently configured song.

This may include:

- Song title
- Artist name
- Album information
- Optional dedication or message

The displayed song information should be updated whenever the music asset is changed.

---

### Synchronized LRC Lyrics

The music section supports lyrics using the LRC lyric format.

An LRC file contains timestamps that determine when each lyric line should appear.

Example:

```lrc
[00:10.50] First lyric line
[00:15.20] Second lyric line
[00:20.75] Third lyric line
```

As the song plays, the interface highlights or displays the lyric line associated with the current playback time.

This creates a lyric experience similar to synchronized lyrics in music-streaming applications.

The lyric system may include:

- Timed lyric display
- Automatic lyric scrolling
- Highlighting of the active lyric
- Previous and upcoming lyric lines
- Synchronization with audio playback
- Support for custom LRC files

When changing the music, the developer must also provide a matching LRC file with accurate timestamps.

---

## Letter Experience Flow

```text
Recipient opens the shared link
                ↓
Animated letter experience begins
                ↓
Recipient reads the personalized message
                ↓
Recipient reaches the scratch-to-reveal section
                ↓
Recipient scratches the covering layer
                ↓
Hidden photo is revealed
                ↓
Recipient may download the photo
                ↓
Recipient continues to the music section
                ↓
Custom vinyl animation begins looping
                ↓
Music plays with synchronized LRC lyrics
                ↓
Recipient may download and preserve the letter
```

---

## Hidden Letter-Creation Area

The project includes a hidden creator or administration area for preparing personalized letters.

The creator can enter the required letter information and save it without manually editing the displayed message every time.

Depending on the current implementation, the creator area may allow the user to:

- Enter the recipient’s name
- Enter the sender’s name
- Write the personalized letter
- Upload or select a hidden photo
- Preview the content
- Save the letter
- Generate a unique link
- Copy the generated link
- Send the link to the recipient

The music, vinyl animation, song information, and LRC lyrics are configured separately in the project code.

---

## Shareable Letter Links

After the letter content is saved, the system generates a unique link.

The creator can send this link to the intended recipient.

Example flow:

```text
Creator opens the hidden letter-creation area
                ↓
Creator writes the personalized message
                ↓
Creator adds the surprise image
                ↓
Letter information is saved
                ↓
System generates a unique identifier
                ↓
A new shareable link is created
                ↓
Creator sends the link to the recipient
```

Each generated link should load the content associated with its unique identifier.

Example:

```text
https://your-domain.com/letter/unique-letter-id
```

The exact URL format depends on the routing and storage implementation used by the project.

---

## Customization

The project is designed so developers can replace the default assets and personalize the experience.

### Replaceable Assets

The following items can be customized:

- Letter text
- Recipient name
- Sender name
- Surprise photo
- Stickers
- Decorative graphics
- Background images
- Font styles
- Color palette
- Animation timing
- Music file
- Vinyl record video
- Song title
- Artist name
- LRC lyric file

---

### Changing the Music

Music is configured directly in the code.

When replacing the music, update all related values:

1. Replace the audio asset.
2. Replace or update the vinyl animation.
3. Change the displayed song title.
4. Change the displayed artist name.
5. Add a matching LRC lyric file.
6. Check and correct the lyric timestamps.
7. Test the audio and lyrics together.

Example configuration concept:

```javascript
const musicConfig = {
  title: "Song Title",
  artist: "Artist Name",
  audioSource: "/assets/music/song-file.mp3",
  vinylSource: "/assets/video/vinyl-loop.mp4",
  lyricsSource: "/assets/lyrics/song-lyrics.lrc"
};
```

The actual configuration may differ depending on the structure of the project.

---

### Changing the Scratch-to-Reveal Image

Replace the configured image asset or upload a new image through the letter-creation area.

The image should be:

- Clear and properly cropped
- Optimized for web use
- Large enough to remain readable
- Compressed to reduce loading time
- Appropriate for the scratch-card dimensions

The project should preserve the original image for the download feature.

---

### Changing Stickers and Decorations

Decorative assets can be replaced inside the project’s asset folders or component configuration.

Recommended formats include:

- PNG for transparent stickers
- WebP for optimized images
- SVG for scalable illustrations
- GIF or WebM for animated decorations

Large files should be compressed to avoid slowing down the letter experience.

---

## Technology and Concepts Used

The project demonstrates several frontend and interactive web-development concepts:

- Responsive web design
- Interactive animations
- Touch and mouse event handling
- Scratch-card canvas effects
- Image uploading and display
- File downloading
- Audio playback
- Video looping
- LRC lyric parsing
- Time-based lyric synchronization
- Dynamic content rendering
- Unique route or link generation
- Letter data storage
- Custom asset management
- User-created content

The exact frameworks, libraries, and storage services depend on the current repository implementation.

---

## LRC Lyrics Format

The project uses LRC files to synchronize lyrics with the selected audio track.

Each lyric line begins with a timestamp:

```lrc
[00:05.00] Opening lyric
[00:10.50] Another lyric line
[00:16.20] The next lyric appears here
```

The timestamp format is:

```text
[minutes:seconds.hundredths]
```

For accurate synchronization:

- Use the same audio version used when creating the timestamps.
- Test the lyrics from beginning to end.
- Adjust timestamps when lyrics appear too early or too late.
- Avoid using an LRC file created for a different version of the song.
- Confirm that the audio does not contain additional silence at the beginning.

---

## Running the Project

### Clone the Repository

```bash
git clone https://github.com/raicin/Surprise-Letter.git
```

Open the project folder:

```bash
cd Surprise-Letter
```

### Install Dependencies

For projects using npm:

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

For projects that use a different command, check the scripts inside the project’s `package.json` file.

If the project is built using plain HTML, CSS, and JavaScript, it may be opened through a local development server instead.

---

## Asset Setup

Before running a customized version, prepare the required assets.

Example asset organization:

```text
assets/
├── images/
│   ├── reveal-photo.jpg
│   ├── background.webp
│   └── decorations/
├── stickers/
│   ├── sticker-1.png
│   └── sticker-2.png
├── music/
│   └── selected-song.mp3
├── lyrics/
│   └── selected-song.lrc
└── video/
    └── vinyl-loop.mp4
```

The actual folder structure may be different in the current repository.

When replacing files, update the related file paths inside the application code.

---

## Core Functionality

The project includes:

- Interactive digital letter presentation
- Personalized letter content
- Cute animated elements
- Custom stickers and decorations
- Scratch-to-reveal image
- Touch and mouse scratch interaction
- Revealed photo download
- Letter download
- Audio playback
- Looping vinyl animation
- Song title and artist display
- Time-synchronized LRC lyrics
- Hidden letter-creation area
- Custom message entry
- Surprise image selection or upload
- Saved letter content
- Unique shareable letter links
- Customizable visual and music assets

---

## Privacy and Security

The project may contain personal messages and private photos.

The following practices should be followed:

- Do not commit private letters to a public repository.
- Do not commit personal photos without permission.
- Do not expose private storage credentials.
- Do not store sensitive configuration directly in source code.
- Use unique and difficult-to-guess letter identifiers.
- Validate uploaded file types.
- Limit the maximum file size of uploaded images.
- Sanitize user-provided letter content.
- Restrict access to the creator area when used in production.
- Remove unnecessary metadata from uploaded images.
- Avoid storing confidential information in browser-only storage.

The hidden creator area should not be treated as secure solely because its route or button is not visible.

For production use, proper authentication and authorization should be added to prevent unauthorized access.

---

## Copyright and Asset Notice

Music, album artwork, lyrics, photos, stickers, and other media may be protected by copyright.

The original personal version used customized assets based on the sender’s chosen song and visual theme.

Public versions of this repository should not include copyrighted commercial music, album artwork, complete lyrics, or other third-party assets unless permission or an appropriate license has been obtained.

Developers using this project should provide their own:

- Licensed music
- Original audio
- Authorized album artwork
- Custom vinyl animation
- Original or permitted stickers
- Properly licensed fonts
- Images used with the owner’s consent
- Lyrics they have permission to display

Project code may be shared without including the private or copyrighted media assets used in the original letter.

---

## My Contributions

I created this project as a personal side project after a friend asked me to develop a surprise letter for their first monthsary.

My responsibilities included:

- Planning the interactive letter experience
- Designing the interface directly during development
- Creating the animated letter presentation
- Adding decorative stickers and visual effects
- Implementing the scratch-to-reveal interaction
- Adding the revealed-image download feature
- Adding the letter download feature
- Creating and integrating a custom vinyl animation
- Implementing music playback
- Displaying song and artist information
- Parsing and synchronizing LRC lyrics
- Creating the hidden letter-creation area
- Implementing personalized letter input
- Adding photo selection or upload
- Saving letter information
- Generating unique shareable links
- Making visual and music assets customizable
- Testing the experience on desktop and mobile devices
- Managing the project through Git and GitHub
- Documenting the project for my professional portfolio

---

## What I Learned

This project allowed me to explore creative web-development features beyond a standard form-based application.

It helped me practice:

- Combining storytelling with user-interface design
- Creating touch-friendly interactions
- Working with canvas-based scratch effects
- Synchronizing interface elements with audio playback
- Parsing timestamped lyric files
- Managing uploaded images
- Generating dynamic letter pages
- Creating downloadable content
- Designing a customizable asset system
- Balancing animation with performance
- Building an emotional and memorable user experience

---

## Future Improvements

Possible future improvements include:

- Music selection inside the creator area
- Vinyl animation selection inside the creator area
- LRC lyric uploading
- Multiple letter themes
- Custom color selection
- Custom font selection
- Drag-and-drop sticker placement
- Letter expiration dates
- Password-protected letters
- Private invitation links
- Creator authentication
- Letter editing after publishing
- Link deletion and deactivation
- Additional scratch-card effects
- Photo galleries
- Mobile sharing options
- Animated envelopes
- Additional download formats
- Improved accessibility controls
- Reduced-motion preferences
- Better media compression
- Cloud-based asset storage
- Letter view analytics

---

## Repository Notice

This repository is presented as part of my personal and professional portfolio.

The project was initially created for a private monthsary celebration. Personal messages, private photos, copyrighted music, album artwork, lyrics, and other original assets may be excluded from the public repository.

Developers can add their own permitted assets when customizing the project.

---

## Author

**Cindy Lou B. Pusod**

- GitHub: [github.com/raicin](https://github.com/raicin)
- LinkedIn: [linkedin.com/in/cindyloupusod](https://www.linkedin.com/in/cindyloupusod)
- Email: [rairaicindylou@gmail.com](mailto:rairaicindylou@gmail.com)

---

## License

This project is intended for personal, portfolio, educational, and authorized demonstration purposes.

No open-source license has been granted. The source code may not be copied, modified, distributed, or reused without permission from the project owner.
