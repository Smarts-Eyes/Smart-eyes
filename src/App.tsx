import Card from "./Components/Card";

function App() {
  	return (
		<>
			<div id="welc">
				Welcome to {" "} <p>Smart Eyes</p>
			</div>
    		<div className="cardContainer">
      			<Card
	  				title="Videos"
					desc="Student vids"
					to="/videos"
				/>
				<Card
	  				title="Students"
					desc="Student list"
					to="/students"
				/>
    		</div>
		</>
  	)
}

export default App
