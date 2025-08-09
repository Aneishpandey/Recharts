
import { AreaChartComponent } from "./Components/AreaChartComponent";
import { BarChartComponent } from "./Components/BarChartComponent";
import { LineChartComponent } from "./Components/LineChartComponent";
import { PieChartComponent } from "./Components/PieChartComponent";






 function App() {
  return (
    <div className="App">
      <LineChartComponent /> <br />
      <br />
      <br /><br /><br />
      <AreaChartComponent /><br /><br /><br />
      <BarChartComponent /> <br /><br /><br />
      <PieChartComponent />

    </div>
  );
}

export default App;
