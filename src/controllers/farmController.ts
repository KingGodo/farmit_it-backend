import { Request, Response } from "express";
import pool from "../db";

export const createFarm = async (req: Request, res: Response) => {
  try {
    const {
      farmerId,
      name,
      city,
      district,
      province,
      size,
      crops,
      latitude,
      longitude
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO farms (
        farmer_id,
        name,
        city,
        district,
        province,
        size,
        crops,
        latitude,
        longitude
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING *
      `,
      [
        farmerId,
        name,
        city,
        district,
        province,
        size,
        crops,
        latitude,
        longitude
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("❌ createFarm error:", error);
    res.status(500).json({ message: "Failed to create farm" });
  }
};

export const getFarmsByFarmer = async (req: Request, res: Response) => {
  try {
    const { farmerId } = req.params;

    const result = await pool.query(
      "SELECT * FROM farms WHERE farmer_id = $1 ORDER BY created_at DESC",
      [farmerId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("❌ getFarmsByFarmer error:", error);
    res.status(500).json({ message: "Failed to fetch farms" });
  }
};

export const updateFarm = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      name,
      city,
      district,
      province,
      size,
      crops,
      latitude,
      longitude
    } = req.body;

    const result = await pool.query(
      `
      UPDATE farms SET
        name = $1,
        city = $2,
        district = $3,
        province = $4,
        size = $5,
        crops = $6,
        latitude = $7,
        longitude = $8,
        updated_at = NOW()
      WHERE id = $9
      RETURNING *
      `,
      [
        name,
        city,
        district,
        province,
        size,
        crops,
        latitude,
        longitude,
        id
      ]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error("❌ updateFarm error:", error);
    res.status(500).json({ message: "Failed to update farm" });
  }
};
