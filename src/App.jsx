import './App.css'

// Data structure for Hacker News-style stories:
// Each story object has:
// - objectID: unique identifier (used as React key)
// - title: title of the article
// - url: link to the article
// - author: who posted it
// - points: popularity score
// - num_comments: number of comments
// This structure is realistic for an API because real APIs return objects with unique IDs for efficient rendering and updates.

const stories = [
  {
    objectID: '1',
    title: 'React is awesome',
    url: 'https://reactjs.org',
    author: 'Facebook',
    points: 150,
    num_comments: 42
  },
  {
    objectID: '2',
    title: 'JavaScript ES6 Features',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    author: 'Mozilla',
    points: 200,
    num_comments: 67
  },
  {
    objectID: '3',
    title: 'Understanding Hooks in React',
    url: 'https://react.dev/learn/hooks-overview',
    author: 'React Team',
    points: 180,
    num_comments: 55
  }
];
function App() {
  return (
    <div>
      <h1>Hacker News Stories</h1>
      {stories.map(story => (
        <article key={story.objectID}>
          <h3>
            <a href={story.url} target="_blank" rel="noopener noreferrer">
              {story.title}
            </a>
          </h3>
          <p>By {story.author}</p>
          <span>{story.points} points | {story.num_comments} comments</span>
        </article>
      ))}
      {/* Reflection:
        1. map() is essential for rendering lists in React because it transforms each item in an array into JSX elements, allowing dynamic rendering of collections.
        2. objectID is the correct key because it's unique and stable, preventing React from re-rendering unnecessarily and avoiding key-related warnings.
        3. When replacing fake data with the Hacker News API, we'll fetch data asynchronously using useEffect and useState, and handle loading/error states.
      */}
    </div>
  );
}

export default App
