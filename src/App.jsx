import React, { Component } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

class App extends Component {
  constructor(props) {
    super(props)

    this.state = {
      Person: {
        fullName: 'Hosea Agbo',
        bio: 'A passionate React developer.',
        imgSrc: 'https://media.istockphoto.com/id/1089489394/photo/freelance-programmer-working-on-computer-from-home.jpg?s=612x612&w=0&k=20&c=GHVXVDpYQHREWV_1PPOZEfaNOPKrvQC3mKRsUOekGlQ=',
        profession: 'Full Stack web developer',
      },
      shows: false,
      timeElapsed: 0,
    }

    this.toggleProfile = this.toggleProfile.bind(this)
  }

  toggleProfile() {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }))
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        timeElapsed: prevState.timeElapsed + 1,
      }))
    }, 1000)
  }

  componentWillUnmount() {
    if (this.timer) {
      clearInterval(this.timer)
    }
  }

  render() {
    const { Person, shows, timeElapsed } = this.state

    return (
      <div className="App">
        <header>
          <a href="https://vite.dev" target="_blank">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
          <h1>React State & Lifecycle</h1>
        </header>

        <main className="card">
          <button onClick={this.toggleProfile} className="toggle-btn">
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {shows && (
            <section className="profile-container">
              <img
                src={Person.imgSrc}
                alt={Person.fullName}
                className="profile-img"
              />
              <div className="profile-info">
                <h2>{Person.fullName}</h2>
                <p className="profession">{Person.profession}</p>
                <p className="bio">{Person.bio}</p>
              </div>
            </section>
          )}

          <footer className="timer-display">
            <p>
              This component has been mounted for:
              <strong> {timeElapsed} </strong>
              second{timeElapsed !== 1 ? 's' : ''}.
            </p>
          </footer>
        </main>

        <p className="read-the-docs">
          Learn more about React lifecycle methods and state management.
        </p>
      </div>
    )
  }
}

export default App
