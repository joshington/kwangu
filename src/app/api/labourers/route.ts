
import {auth} from "@/auth";


import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Labourer from "@/models/Labourer";
import { LABOUR_SKILLS } from "@/types/labourer";
import { labourerSchema } from "@/lib/validations/labourer";

export const runtime = "nodejs";

// Register a new labourer
export async function POST(request: NextRequest) {
    const session = await auth();

    if (!session?.user || session.user.role !== "admin") {
        return Response.json(
            { message: "Unauthorized access" },
            {
            status: 401,
            headers: {
                "Cache-Control": "no-store",
            },
            }
        );
    }
  try {
    const body = await request.json();

    // Validate submitted information
    const validation = labourerSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check the submitted information",
          errors: validation.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    await dbConnect();

    const existingLabourer = await Labourer.findOne({
      phoneNumber: validation.data.phoneNumber,
    });

    if (existingLabourer) {
      return NextResponse.json(
        {
          success: false,
          message: "A labourer with this phone number already exists",
        },
        { status: 409 }
      );
    }

    const labourer = await Labourer.create({
      ...validation.data,
      membership: {
        status: "unpaid",
        amount: 10000,
      },
      verificationStatus: "pending",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Labourer registered successfully",
        data: labourer,
        headers: {
          "Cache-Control": "no-store",
        },
      },
      
      { status: 201 }
    );

  } catch (error) {
    console.error("Labourer registration error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while registering labourer",
      },
      { status: 500 }
    );
  }
}

// Retrieve registered labourers
export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);

    const q = searchParams.get("q")?.trim();
    const skill = searchParams.get("skill");
    const district = searchParams.get("district");

    const filter: Record<string, unknown> = {};

    if (q) {
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { fullName: { $regex: escaped, $options: "i" } },
        { phoneNumber: { $regex: escaped, $options: "i" } },
      ];
    }

    if (
      skill &&
      LABOUR_SKILLS.includes(skill as (typeof LABOUR_SKILLS)[number])
    ) {
      filter.skills = skill;
    }

    if (district) {
      filter["location.district"] = {
        $regex: `^${district.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
        $options: "i",
      };
    }

    const labourers = await Labourer.find(filter)
      .sort({ createdAt: -1 })
      .limit(100)
      .select("-__v")
      .lean();

    return NextResponse.json({
      success: true,
      count: labourers.length,
      data: labourers,
    });

  } catch (error) {
    console.error("Fetch labourers error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to retrieve labourers",
      },
      { status: 500 }
    );
  }
}
