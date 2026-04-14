import {Switch, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import PopularMovies from './pages/PopularMovies'
import TopRatedMovies from './pages/TopRatedMovies'
import UpcomingMovies from './pages/UpcomingMovies'
import SearchPage from './pages/SearchPage'

function App() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route exact path="/" component={PopularMovies} />
        <Route path="/top-rated" component={TopRatedMovies} />
        <Route path="/upcoming" component={UpcomingMovies} />

        {/* ✅ FIXED */}
        <Route path="/search" component={SearchPage} />
      </Switch>
    </>
  )
}

export default App
