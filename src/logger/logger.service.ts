import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';

@Injectable()
export class LoggerService {
    private readonly logger = new Logger(LoggerService.name)

    @Cron('*/1 * * * * *') // executando a cada 1 segundo
    handleCron() {
        this.logger.debug('Loggando a cada um segundo!!!!!')
    }

    // '* * * * * *'
    //  | | | | | |
    //  | | | | | -> Dia da semana
    //  | | | | -> Meses
    //  | | | -> Dia do mes
    //  | | -> Horas
    //  | -> Minutos
    //  -> Segundos

    // Exemplos de padrões
    // 45 * * * * * -> Todo minuto no 45º segundo
    // 0 10 * * * * -> Toda hora no inicio do 10º minuto
    // 0 */30 9-17 * * * -> A cada meia hora entre as 9 da manha e 17 da tarde
    // 0 30 11 * * 1-5 -> Segunda a sexta as 11:30
}
