const db = require("../database/databaseConfig");

const GetAllSalasDeAula = async () => {
    try {
        const result = await db.query(
            'SELECT * FROM salasdeaula WHERE removido = false ORDER BY descricao ASC'
        );
        return result.rows;
    } catch (error) {
        throw new Error(`[mdlSalasDeAula|GetAllSalasDeAula] ${error.message}`);
    }
};

const GetSalasDeAulaByID = async (salasDeAulaIDPar) => {
    try {
        const result = await db.query(
            'SELECT * FROM salasdeaula WHERE "salasDeAulaID" = $1 AND removido = false ORDER BY descricao ASC',
            [salasDeAulaIDPar]
        );
        return result.rows;
    } catch (error) {
        throw new Error(`[mdlSalasDeAula|GetSalasDeAulaByID] ${error.message}`);
    }
};

const InsertSalasDeAula = async (registroPar) => {
    let linhasAfetadas;
    let msg = "ok";
    try {
        linhasAfetadas = (
            await db.query(
                'INSERT INTO salasdeaula ("salasDeAulaID", nome, capacidade, localizacao, descricao, removido) ' +
                'VALUES (default, $1, $2, $3, $4, $5) RETURNING *',
                [
                    registroPar.nome,
                    registroPar.capacidade,
                    registroPar.localizacao,
                    registroPar.descricao,
                    registroPar.removido || false
                ]
            )
        ).rowCount;
    } catch (error) {
        msg = `[mdlSalasDeAula|InsertSalasDeAula] ${error.detail || error.message}`;
        linhasAfetadas = -1;
    }

    return { msg, linhasAfetadas };
};

const UpdateSalasDeAula = async (registroPar) => {
    let linhasAfetadas;
    let msg = "ok";
    try {
        linhasAfetadas = (
            await db.query(
                'UPDATE salasdeaula SET ' +
                'nome = $2, ' +
                'capacidade = $3, ' +
                'localizacao = $4, ' +
                'descricao = $5, ' +
                'removido = $6 ' +
                'WHERE "salasDeAulaID" = $1',
                [
                    registroPar.salasDeAulaID,
                    registroPar.nome,
                    registroPar.capacidade,
                    registroPar.localizacao,
                    registroPar.descricao,
                    registroPar.removido || false
                ]
            )
        ).rowCount;
    } catch (error) {
        msg = `[mdlSalasDeAula|UpdateSalasDeAula] ${error.detail || error.message}`;
        linhasAfetadas = -1;
    }

    return { msg, linhasAfetadas };
};

const DeleteSalasDeAula = async (registroPar) => {
    let linhasAfetadas;
    let msg = "ok";
    try {
        linhasAfetadas = (
            await db.query(
                'UPDATE salasdeaula SET removido = true WHERE "salasDeAulaID" = $1',
                [registroPar.salasDeAulaID]
            )
        ).rowCount;
    } catch (error) {
        msg = `[mdlSalasDeAula|DeleteSalasDeAula] ${error.detail || error.message}`;
        linhasAfetadas = -1;
    }

    return { msg, linhasAfetadas };
};

module.exports = {
    GetAllSalasDeAula,
    GetSalasDeAulaByID,
    InsertSalasDeAula,
    UpdateSalasDeAula,
    DeleteSalasDeAula,
};