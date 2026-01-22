
function DashboardLayout({children}){
    return(
        <>
            <div style={{ display: "flex" }}>
                <aside style={{ width: "200px" }}>
                    <h3>Sidebar</h3>
                    <p>Profile</p>
                    <p>Settings</p>
                </aside>
                <main>
                    {children}
                </main>
            </div>
        </>
    )
}
export default DashboardLayout;