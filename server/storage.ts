import { type User, type InsertUser, type Experience, type InsertExperience } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllExperiences(): Promise<Experience[]>;
  getExperience(id: string): Promise<Experience | undefined>;
  createExperience(experience: InsertExperience): Promise<Experience>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private experiences: Map<string, Experience>;

  constructor() {
    this.users = new Map();
    this.experiences = new Map();
    this.initializeExperiences();
  }

  private initializeExperiences() {
    const sampleExperiences: InsertExperience[] = [
      {
        title: "Traditional Tea Ceremony in Kyoto",
        description: "Immerse yourself in Japanese culture with an authentic tea ceremony at a historic temple. Learn the art of matcha preparation from a certified tea master.",
        location: "Kyoto, Japan",
        image: "/assets/generated_images/Japanese_temple_cultural_experience_2296e829.png",
        rating: "4.9",
        reviewCount: 342,
        category: "Cultural Tours",
      },
      {
        title: "Alpine Hiking Adventure",
        description: "Trek through breathtaking mountain landscapes with experienced guides. Perfect for adventure seekers looking for stunning vistas and challenging trails.",
        location: "Swiss Alps, Switzerland",
        image: "/assets/generated_images/Mountain_hiking_adventure_experience_4f27d110.png",
        rating: "4.8",
        reviewCount: 256,
        category: "Adventure",
      },
      {
        title: "Tuscan Pasta Making Class",
        description: "Master the art of Italian pasta with a local nonna in her rustic kitchen. Learn family recipes passed down through generations.",
        location: "Tuscany, Italy",
        image: "/assets/generated_images/Italian_cooking_culinary_experience_0fdfce1e.png",
        rating: "5.0",
        reviewCount: 189,
        category: "Culinary",
      },
      {
        title: "Great Barrier Reef Diving",
        description: "Explore the world's largest coral reef system with expert dive instructors. Encounter vibrant marine life in crystal-clear tropical waters.",
        location: "Queensland, Australia",
        image: "/assets/generated_images/Underwater_diving_nature_excursion_0087fb2c.png",
        rating: "4.9",
        reviewCount: 428,
        category: "Adventure",
      },
      {
        title: "Hot Air Balloon Over Bagan",
        description: "Float above ancient temples at sunrise for a magical aerial view of Myanmar's archaeological wonders. A once-in-a-lifetime experience.",
        location: "Bagan, Myanmar",
        image: "/assets/generated_images/Hot_air_balloon_cultural_tour_023578ea.png",
        rating: "5.0",
        reviewCount: 512,
        category: "Cultural Tours",
      },
      {
        title: "Serengeti Safari Experience",
        description: "Witness the great migration and encounter Africa's iconic wildlife on an expertly guided safari through Tanzania's most famous national park.",
        location: "Serengeti, Tanzania",
        image: "/assets/generated_images/Safari_wildlife_adventure_experience_0bc699e2.png",
        rating: "4.8",
        reviewCount: 381,
        category: "Wildlife",
      },
    ];

    sampleExperiences.forEach((exp) => {
      const id = randomUUID();
      const experience: Experience = { ...exp, id };
      this.experiences.set(id, experience);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllExperiences(): Promise<Experience[]> {
    return Array.from(this.experiences.values());
  }

  async getExperience(id: string): Promise<Experience | undefined> {
    return this.experiences.get(id);
  }

  async createExperience(insertExperience: InsertExperience): Promise<Experience> {
    const id = randomUUID();
    const experience: Experience = { ...insertExperience, id };
    this.experiences.set(id, experience);
    return experience;
  }
}

export const storage = new MemStorage();
