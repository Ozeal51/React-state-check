import React from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// convert the functional component to a class-based one
class App extends React.Component {
  constructor(props) {
    super(props)
    // initial state contains a Person object, a toggle flag and a timer
    this.state = {
      person: {
        fullName: 'John Doe',
        bio: 'A short bio about John.',
        imgSrc: reactLogo, // you can change to another image URL/path
        profession: 'Software Engineer',
      },
      shows: false,
      secondsSinceMount: 0,
    }

    this.toggleShow = this.toggleShow.bind(this)
  }

  toggleShow() {
    this.setState((prev) => ({ shows: !prev.shows }))
  }

  componentDidMount() {
    // start a timer to track seconds since mount
    this.interval = setInterval(() => {
      this.setState((prev) => ({ secondsSinceMount: prev.secondsSinceMount + 1 }))
    }, 1000)
  }

  componentWillUnmount() {
    // clean up the timer
    clearInterval(this.interval)
  }

  render() {
    const { person, shows, secondsSinceMount } = this.state

    return (
      <>
        <div>
          <a href="https://vite.dev" target="_blank">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <h1>Vite + React</h1>
        <div className="card">
          <button onClick={this.toggleShow}>
            {shows ? 'Hide' : 'Show'} profile
          </button>
          <p>Component mounted {secondsSinceMount} second{secondsSinceMount !== 1 ? 's' : ''} ago</p>
          {shows && (
            <div className="profile">
              <h2>{person.fullName}</h2>
              <img src={person.imgSrc} alt={person.fullName} width={100} />
              <p>{person.bio}</p>
              <p>Profession: {person.profession}</p>
            </div>
          )}
          <p>
            Edit <code>src/App.jsx</code> and save to test HMR
          </p>
        </div>
        <p className="read-the-docs">
          Click on the Vite and React logos to learn more
        </p>
      </>
    )
  }
}

export default App
