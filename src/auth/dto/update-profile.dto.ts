import { IsString, IsOptional, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateProfileDto {
  @ApiProperty({ 
    example: 'Jane Doe', 
    description: 'Updated full name',
    required: false,
    minLength: 2,
    maxLength: 50
  })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  fullName?: string;

  @ApiProperty({ 
    example: 'oldpassword123', 
    description: 'Current password (required if changing password)',
    required: false,
    minLength: 6,
    maxLength: 20
  })
  @IsOptional()
  @IsString()
  @MinLength(6)
  @MaxLength(20)
  currentPassword?: string;

  @ApiProperty({ 
    example: 'newpassword456', 
    description: 'New password',
    required: false,
    minLength: 6,
    maxLength: 20
  })
  @IsOptional()
  @IsString()
  @MinLength(6)
  @MaxLength(20)
  newPassword?: string;

  @ApiProperty({ example: '123 Main St', description: 'Address', required: false })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({ example: '0912345678', description: 'Phone number', required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ example: 'Vietcombank', description: 'Bank Name', required: false })
  @IsOptional()
  @IsString()
  bankName?: string;

  @ApiProperty({ example: '1234567890', description: 'Bank Account Number', required: false })
  @IsOptional()
  @IsString()
  bankAccountNumber?: string;

  @ApiProperty({ example: 'NGUYEN VAN A', description: 'Bank Account Holder', required: false })
  @IsOptional()
  @IsString()
  bankAccountHolder?: string;
}