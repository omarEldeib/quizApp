export default function Nextbutton({dispatch ,text}) {
    return (
        <button className="next-button btn btn-ui " onClick = {dispatch}>{text}</button>
    );
}