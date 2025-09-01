import prisma from '../database/db.js'

class UserVeiculos {
    async list(req, res) {
        try {
            const users = await prisma.veiculos.findMany()

            res.json(users)
        } catch (error) {
            console.log(error);
        }
    }

    async listId(req, res) {
        const veiculoId = req.params.id

        try {
            const veiculo = await prisma.veiculos.findUnique({
                where: { id: veiculoId }
            })

            res.json(veiculo)
        } catch (error) {
            console.log(error);
        }
    }

    async create(req, res) {
        const { modelo, marca } = req.body

        try {
            const veiculo = await prisma.veiculos.create({
                data: {
                    modelo,
                    marca
                }
            })

            return res.status(201).send(veiculo)
        } catch (error) {
        }
    }

    async update(req, res) {
        const id = req.params.id
        const { modelo, marca } = req.body

        const veiculo = await prisma.veiculos.update({
            where: { id: id },
            data: { modelo: modelo, marca: marca }
        })
        return res.status(201).send(veiculo)
    }

    async delete(req, res) {
        const id = req.params.id

        const veiculo = await prisma.veiculos.delete({
            where: { id: id }
        })
        return res.status(200).send()
    }
}

export default UserVeiculos