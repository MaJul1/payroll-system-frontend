import { useSidebar } from "../hook/useSidebar"

const HomePage = () => {
  useSidebar('home')

  return (
    <div>HomePage</div>
  )
}

export default HomePage