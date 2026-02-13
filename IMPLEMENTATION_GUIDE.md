# Valentine's Day App - Implementation Guide

## Features Implemented

### 1. Clothes Selection Screen
- Users can choose from 5 outfit colors: **Black, Red, Blue, White, Cream**
- Each outfit displays a complete styling guide with matching accessories
- Selected outfit is highlighted with a visual indicator
- Beautiful grid layout with hover effects and smooth transitions

### 2. Reveal Screen (Updated)
- Displays both the selected location AND the selected clothing
- Side-by-side comparison showing the date destination and outfit choice
- Summary of all date details in an elegant card format
- Includes a "Go to Puzzle Game" button to proceed to the next stage

### 3. Puzzle Game Screen
- Interactive puzzle game where users complete a photo puzzle
- Features the couple's photo as the puzzle image
- Celebratory confetti animation when puzzle is completed
- Smooth transition to email confirmation screen

### 4. Email Confirmation Screen
- Beautiful summary of all selections:
  - Location
  - Selected Outfit
  - Transportation Method
  - Companion Details
- "Send Email & Confirm" button that sends all details to carlogayap2001@gmail.com
- Success screen with celebratory confetti upon successful email send

## User Flow

```
Question Screen (Valentine's Day proposal)
    ↓
Location Selection (Choose between 2 destinations)
    ↓
Clothes Selection (Pick from 5 outfit colors)
    ↓
Reveal Screen (See location + outfit together)
    ↓
Puzzle Game (Build photo puzzle)
    ↓
Email Confirmation (Send details to email)
    ↓
Success Screen (Celebration!)
```

## Environment Variables Required

To enable email functionality, add these environment variables in your Vercel project:

```
GMAIL_USER=your-gmail-address@gmail.com
GMAIL_PASSWORD=your-app-password
```

**Note:** Use a Gmail App Password (not your regular password) for security:
1. Go to Google Account settings
2. Enable 2-Factor Authentication if not already enabled
3. Generate an App Password
4. Use that 16-character password in the environment variable

## File Structure

```
app/
├── page.tsx                    # Main Valentine's app with all screens
├── api/
│   └── send-email/
│       └── route.ts           # Email sending API endpoint
├── layout.tsx                 # Layout with metadata
└── globals.css                # Custom animations and theme

public/images/                 # Date location images
```

## Key Components

### Page Stages (in app/page.tsx)
- `question` - Initial Valentine's Day proposal
- `selection` - Location selection screen
- `clothes` - Outfit/clothing selection screen
- `reveal` - Combined location and outfit reveal
- `puzzle` - Interactive puzzle game
- `email` - Email confirmation and sending

### Custom Animations (in globals.css)
- `animate-float` - Floating heart animations
- `animate-fade-in` - Fade-in entrance animation
- `animate-heartbeat` - Pulsing heartbeat effect
- `animate-confetti` - Falling confetti animation
- `animate-gradient` - Gradient background animation

## Clothing Options

The app includes 5 pre-defined outfit collections:

1. **Black** - Elegant and sophisticated looks
2. **Red** - Bold and romantic statements
3. **Blue** - Classic and timeless styles
4. **White** - Pure and elegant ensembles
5. **Cream** - Soft and romantic palettes

Each outfit includes:
- Complete clothing ensemble
- Matching accessories (jewelry, bags, shoes)
- Coordinated styling suggestions

## Email Details Sent

When the user confirms and sends the email, the following information is included:

- Location: The selected date destination
- Outfit: The chosen clothing color/collection
- Transportation: How they'll get there
- Companion: Who's going with them
- Puzzle: Confirmation that puzzle was completed
- Personalized HTML email with theme styling

## Styling & Design

The app uses:
- **Color Scheme**: Romantic dark theme with primary (red/pink) and accent (gold/warm) colors
- **Typography**: Geist font family for clean, modern appearance
- **Layout**: Responsive design that works on mobile and desktop
- **Effects**: Smooth animations, confetti effects, gradient backgrounds
- **UI Components**: shadcn/ui components with custom styling

## Testing the Email Feature

1. Set up GMAIL_USER and GMAIL_PASSWORD environment variables
2. Navigate through the app to the email confirmation screen
3. Click "Send Email & Confirm"
4. Check carlogayap2001@gmail.com for the styled email

The email includes:
- HTML-formatted content
- Gradient background styling
- All selected date details
- Romantic theme matching the app design

## Customization

### To change the email recipient:
Edit `/app/api/send-email/route.ts` line 27:
```typescript
to: "your-email@example.com"  // Change this
```

### To add more outfit options:
Edit `/app/page.tsx` around line 33-54 and add new entries to `clothingOptions` array

### To change the puzzle image:
Edit `/app/page.tsx` line 56:
```typescript
const puzzleImage = "your-new-image-url"
```

## Notes

- Email functionality requires GMAIL_USER and GMAIL_PASSWORD environment variables
- Without these variables, the email screen will attempt to send but fail gracefully
- All outfit images are loaded from Vercel Blob Storage
- The app is fully responsive and mobile-friendly
- All animations are performant and optimized
