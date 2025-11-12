import {
  Injectable,
  ConflictException,
  NotFoundException,
} from "@nestjs/common";
import { Repository } from "typeorm";
import { User } from "./entities/user.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateUserDto } from "./dto/create-user.dto";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>
  ) {}

  async create(dto: CreateUserDto): Promise<User[]> {
    const existing = await this.usersRepo.findOne({
      where: { email: dto.email },
    });
    if (existing) throw new ConflictException("email already exists");
    const user = this.usersRepo.create(dto as any);
    return await this.usersRepo.save(user);
  }

  async findOne(id: string): Promise<User> {
    const u = await this.usersRepo.findOne({ where: { id } });
    if (!u) throw new NotFoundException("user not found");
    return u;
  }
}
