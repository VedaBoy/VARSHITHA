# AI Interview Assistant

A React-based AI-powered interview assistant with a hand-drawn, doodle-style UI theme. The application provides two main tabs: one for interviewees to take AI-conducted interviews, and another for interviewers to review candidate performance.

## Features

### 🎯 Core Functionality
- **Dual Interface**: Separate tabs for interviewees and interviewers
- **Resume Upload**: Support for PDF and DOCX files with automatic data extraction
- **AI Interview Flow**: Timed interviews with 10 pre-defined questions
- **Real-time Chat**: Interactive chat interface for Q&A
- **Progress Tracking**: Visual progress indicators and timers
- **Local Persistence**: All data saved locally using Zustand with localStorage

### 🎨 Design Features
- **Hand-drawn Theme**: Cartoonish, doodle-style UI with thick black outlines
- **Color Scheme**: White and blue (#2754FF) primary colors
- **Playful Elements**: Rounded cards, sticker-like buttons, floating doodles
- **Responsive Design**: Works on desktop and mobile devices
- **Smooth Animations**: Framer Motion animations throughout

### 📊 Interviewer Dashboard
- **Candidate List**: View all candidates sorted by score
- **Search & Filter**: Find candidates by name, email, or phone
- **Status Filtering**: Filter by completed, in-progress, or pending
- **Detailed Views**: Complete interview history and AI summaries
- **Score Tracking**: Visual score indicators with color coding

### 👤 Interviewee Experience
- **Resume Upload**: Drag-and-drop or click to upload
- **Information Collection**: Gathers missing contact details
- **Timed Interviews**: 10 questions with progress tracking
- **Real-time Feedback**: Immediate AI responses
- **Welcome Back Modal**: Resume unfinished sessions

## Installation

1. **Clone or download the project files**

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

## Usage

### For Interviewees
1. Navigate to the "Interviewee" tab
2. Upload your resume (PDF or DOCX)
3. Complete any missing information if prompted
4. Answer the 10 interview questions
5. Review your score and AI summary

### For Interviewers
1. Navigate to the "Interviewer" tab
2. View the dashboard with candidate statistics
3. Use search and filters to find specific candidates
4. Click on any candidate to view detailed interview history
5. Review scores, chat logs, and AI summaries

## Technology Stack

- **React 18**: Frontend framework
- **Zustand**: State management with persistence
- **Framer Motion**: Animations and transitions
- **CSS3**: Custom styling with CSS Grid and Flexbox
- **HTML5**: File upload and local storage
- **JavaScript**: Resume parsing and interview logic

## File Structure

```
src/
├── components/
│   ├── IntervieweeTab.js      # Main interviewee interface
│   ├── InterviewerTab.js      # Main interviewer dashboard
│   ├── ResumeUploader.js      # File upload component
│   ├── ChatInterface.js       # Interview chat system
│   ├── InterviewTimer.js      # Time tracking component
│   ├── InterviewProgress.js   # Progress visualization
│   ├── CandidateCard.js       # Candidate list item
│   ├── CandidateDetail.js     # Detailed candidate view
│   ├── SearchAndFilter.js     # Search and filtering
│   └── WelcomeBackModal.js    # Resume session modal
├── store/
│   └── useStore.js            # Zustand state management
├── App.js                     # Main app component
├── App.css                    # Main styles
├── index.js                   # App entry point
└── index.css                  # Global styles
```

## Key Features Explained

### Resume Processing
- Extracts name, email, and phone from uploaded documents
- Handles both PDF and DOCX formats
- Falls back to manual input if extraction fails

### Interview Flow
- 10 pre-defined questions covering common interview topics
- Real-time scoring based on response quality and completion
- Automatic progression through questions
- Time tracking for each question and overall session

### Data Persistence
- All candidate data stored in localStorage
- Interview progress automatically saved
- Welcome Back modal for unfinished sessions
- Complete state restoration on app reload

### Responsive Design
- Mobile-first approach
- Adaptive layouts for different screen sizes
- Touch-friendly interface elements
- Optimized for both desktop and mobile use

## Customization

### Styling
- Modify `src/App.css` for main theme changes
- Update CSS custom properties in `:root` for colors
- Adjust animation timings in Framer Motion components

### Interview Questions
- Edit the `interviewQuestions` array in `ChatInterface.js`
- Modify scoring algorithm in `calculateScore()` function
- Update progress calculations based on question count

### Resume Processing
- Enhance `extractResumeData()` in `ResumeUploader.js`
- Add support for additional file formats
- Improve text parsing algorithms

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Notes

- Uses React.memo and useMemo for optimization
- Lazy loading for large candidate lists
- Efficient state updates with Zustand
- Minimal bundle size with tree shaking

## Future Enhancements

- Real AI integration for dynamic questions
- Voice-to-text for spoken answers
- Advanced resume parsing with ML
- Export functionality for interview reports
- Multi-language support
- Advanced analytics and insights

## License

This project is open source and available under the MIT License.
# VARSHITHA
