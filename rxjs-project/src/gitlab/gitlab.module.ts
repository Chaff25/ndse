import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { GitlabController } from './gitlab.controller';
import { GitlabService } from './gitlab.service';

@Module({
    imports: [HttpModule],
    controllers: [GitlabController],
    providers: [GitlabService],
})
export class GitlabModule {}