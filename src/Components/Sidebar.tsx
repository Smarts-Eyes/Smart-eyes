import { useNavigate, useLocation } from "react-router-dom"

type SideBarItems = {
    title:string,
    link:string
}

const SideData:SideBarItems[] = [
    {
        title:"Home",
        link:"/"
    },
    {
        title:"Videos",
        link:"/videos"
    },
    {
        title:"Students",
        link:"/students"
    }
]

export default function Sidebar() {
    const nav = useNavigate();
    const loc = useLocation();
    return (
        <>
            <div className="sidebar">
                <div><img src='/vite.svg' style={{width:"100%", height:"auto"}}></img></div>
                {
                SideData.map(({title, link}) => {
                    const cur = loc.pathname == link ? "cur" : ""
                    return (
                    <div key={title} onClick={() => nav(link)} className={`sideitem ${cur}`}>
                        {title}
                    </div>
                )
                })}
            </div>
        </>
    )
}

