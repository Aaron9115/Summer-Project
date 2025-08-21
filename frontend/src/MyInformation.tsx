import NewParams from "./NewParams";

function MyInformation({name,email, isShowProfessor}:{name: string, email: string, isShowProfessor: boolean}) {
    return(
     <div>
        <h1>My Information</h1>
        <p>Name: {name}</p>
        <p>Email: {email}</p>
        {isShowProfessor ?(
            <>
        <h2>New Params</h2>
        <NewParams id={1} name="Fred" username="aaron" />
        </>
    
    ): null}
    </div>
    );
}

export default MyInformation;