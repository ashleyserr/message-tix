import express from 'express'
import cors from 'cors';
import pool from './db.js';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());


app.get('/api/messages', async (req, res) => {
    try{
        const result = await pool.query(
            'SELECT * FROM messages ORDER BY id ASC'
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to retreive messages'});
    }
});

app.post('/api/messages', async(req,res) => {
    try{
        const { callerName, callerPhone, recipient, message, priority, completed } = req.body;

        const result = await pool.query(
            `INSERT INTO messages
            ("callerName", "callerPhone", recipient, message, priority, completed)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [callerName, callerPhone, recipient, message, priority, completed]
        );

        res.status(201).json(result.rows[0]);

    }catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create message'});
    }
});

app.put('/api/messages/:id', async (req, res) => {
    const { completed, resolution_notes } = req.body;
    const { id } = req.params;
    try {
        const result = await pool.query(
            `UPDATE messages
             SET completed = COALESCE($1, completed),
                resolution_notes = COALESCE($2, resolution_notes)
             WHERE id = $3
             RETURNING *`,
            [completed ?? null, resolution_notes ?? null, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Message not found' });
        }

        res.json(result.rows[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update message' });
    }
});

app.delete('/api/messages/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);

        const result = await pool.query(
            `DELETE FROM messages
             WHERE id = $1
             RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Message not found' });
        }

        res.json({ message: 'Message deleted' });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete message' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});