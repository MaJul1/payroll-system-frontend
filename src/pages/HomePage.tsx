import { useSidebarActive } from "../hook/useSidebarActive"

const HomePage = () => {
  useSidebarActive('home')

  return (
    <div>HomePage</div>
  )
}

export default HomePage