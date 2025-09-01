import Router from 'express'
import UserVeiculos from '../config/app.config.js'

const router = Router()
const veiculo = new UserVeiculos()

router.get('/', veiculo.list)

router.get('/:id', veiculo.listId)

router.post('/create', veiculo.create)

router.put('/:id', veiculo.update)

router.delete('/:id', veiculo.delete)

export default router