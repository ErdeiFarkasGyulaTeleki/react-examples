import { useParams } from "react-router-dom";

export default function Customer() {
    const { name } = useParams();

    return (
        <div>
            <h1>{name}</h1>
        </div>
    );
}
