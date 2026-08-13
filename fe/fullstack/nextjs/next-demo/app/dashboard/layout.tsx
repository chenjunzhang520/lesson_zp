import Link from "next/link";
export default function Dashboardlayout({children}) {
    return (
        <div>
            <nav>
                Nav
                <Link href="/dashboard/settings">Settings</Link>
            </nav>
            {children}
        </div>
    )
}