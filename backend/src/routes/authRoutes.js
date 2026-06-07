import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === 'admin@mp.com' &&
      password === '123456'
    ) {
      const token = jwt.sign(
        {
          email,
          role: 'administrador',
        },
        process.env.JWT_SECRET,
        {
          expiresIn: '7d',
        }
      );

      return res.json({
        token,
        user: {
          name: 'Mauricio Piñero',
          role: 'Administrador',
        },
      });
    }

    return res.status(401).json({
      message: 'Credenciales inválidas',
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: error.message,
    });
  }
});

export default router;