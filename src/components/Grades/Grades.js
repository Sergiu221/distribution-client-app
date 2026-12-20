import React, {useState, useEffect} from "react";
import {API} from "../utils/API";
import "react-bootstrap-table/dist/react-bootstrap-table-all.min.css";
import Table from "../Table";

export default function Grades() {
    const baseUrl = 'grades';
    const [grades, setGrades] = useState([]);

    const fetchData = () => {
        (async () => {
            const result = await API.get(baseUrl);
            console.log(result.data);
            setGrades(result.data);
        })();
    };

    useEffect(() => {
        fetchData()
    }, []);

    function showName(candidateDto) {
        return candidateDto.lastName + candidateDto.firstName;
    }

    const buildColumnData = [
        {field: "cnp", text: "CNP", dataType: "java.lang.Long", extra: {isKey: true}},
        {
            field: "candidateDto",
            dataType: "com.sergiu.dto.candidateDTO",
            text: "Nume",
            extra: {dataFormat: showName, editable: false}
        },

        {field: "firstGrade", text: "Nota 1", dataType: "java.lang.Double"},
        {field: "nameProfessorOne", text: "Profesor 1", dataType: "java.lang.String"},
        {field: "secondGrade", text: "Nota 2", dataType: "java.lang.Double"},
        {field: "nameProfessorTwo", text: "Profesor 2", dataType: "java.lang.String"},
    ];

    return (
        <React.Fragment>
            <Table data={grades} baseUrl={'grades'} columnData={buildColumnData}/>
        </React.Fragment>
    );
}