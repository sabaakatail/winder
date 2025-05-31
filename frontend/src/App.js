import { Component } from "react";
import "./App.css";

class App extends Component {
  state = {
    profile: {},
  };

  async componentDidMount() {
    const response = await fetch("/v1/api/profiles/2", {
      headers: {
        Accept: "application/json",
      },
    });
    const body = await response.json();
    this.setState({ profile: body });
  }

  render() {
    const { profile } = this.state;
    return (
      <div className="App">
        <header className="App-header">
          <div className="App-intro">
            <h2>Profiles</h2>
            <div>
              {profile.firstName} {profile.lastName}
            </div>
          </div>
        </header>
      </div>
    );
  }
}
export default App;
