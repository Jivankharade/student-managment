import prisma from '../utils/prisma.js';

export const getFees = async (req, res, next) => {
  try {
    const fees = await prisma.fee.findMany({ include: { student: true } });
    res.json(fees);
  } catch (error) {
    next(error);
  }
};

export const payFee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;
    
    const fee = await prisma.fee.findUnique({ where: { id: Number(id) } });
    if (!fee) return res.status(404).json({ error: 'Fee record not found' });
    
    const newAmountPaid = fee.amountPaid + Number(amount);
    let status = 'PARTIAL';
    if (newAmountPaid >= fee.amountTotal) {
      status = 'PAID';
    }

    const updatedFee = await prisma.fee.update({
      where: { id: Number(id) },
      data: {
        amountPaid: newAmountPaid,
        status,
        paymentDate: status === 'PAID' ? new Date() : null
      }
    });

    res.json(updatedFee);
  } catch (error) {
    next(error);
  }
};
