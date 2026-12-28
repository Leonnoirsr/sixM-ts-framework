
interface Gun {
  name: string;
  serial: string;
  scratched: boolean;
  holder: number;
  hash: string;
}

interface GunModel {
  name: string;
  prefix: string;
  weapon: string;
  hash: string;

}

const models: Record<string, GunModel> = {
  GIRARDI_ES9: {
    name: "Girardi ES9",
    prefix: "ES9",
    weapon: "pistol",
    hash: '362c337e'
  },
};

export function createGunsService() {
  const guns: Gun[] = [];

  function getGuns(playerId: number): Gun[] {
    return guns.filter((gun) => gun.holder === playerId);
  }

  function createSerial(model: string): string {
    const prefix: string | GunModel = models[model].prefix;

    if (!prefix) {
      return "";
    }

    let serialRandomNumber: string = random.token(4);
    let serial: string = `${prefix}-${serialRandomNumber}`;

    while (guns.some((gun) => gun.serial === serial)) {
      serialRandomNumber = random.token(4);
      serial = `${prefix}-${serialRandomNumber}`;
    }

    return serial;
  }


  function createGun(model: string, holder: number): Gun | undefined {

  
    const gunModel = models[model];
    if(!gunModel){
      return undefined
    }

    const gun: Gun = {
      name: gunModel.name,
      serial: createSerial(model),
      scratched: false,
      holder: holder,
      hash: gunModel.hash
    }

    guns.push(gun);

    return gun


  }

  function scratchSerial(holderId: number, hashId: string) {

   const foundGun = guns.find((gun) => gun.holder === holderId && gun.hash === hashId && gun.scratched === false )

    if(!foundGun) {
      return undefined
    }

    foundGun.scratched = true;

    return foundGun;


  }

  return {
    getGuns,
    createSerial,
    createGun,
    scratchSerial
  };
}
