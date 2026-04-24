 import Event from "../models/eventModel.js";
import EventParticipant from "../models/PartcipentModel.js";
 import User from "../models/userModel.js";
 import { Op, where } from "sequelize";
 
 async function createEvent(req,res) {

    const {name, discription, limit} = req.body;
    const user = req.user;
    console.log(user);
    
    try {
        const event = await Event.create({
            creator_id: user.id,
            name,
            description : discription,
            participant_limit: limit
        });

        return res.status(200).json({success : true, message : "Event Created", event})

    } catch (error) {
        return res.status(500).json({success : false, message : error.message})
    }
}

async function getAllEvents(req,res) {
    const user = req.user;
    try {
    const events = await Event.findAll({where: 
            {creator_id : user.id,
            isDeleted : false
        }})
    return res.status(200).json({success : true, events})
    } catch (error) {
        return res.status(500).json({success : false, message : error.message})
    }
}

async function deleteEvent(req,res) {
    const id = req.params.id;
    try {
        await Event.update(
            {isDeleted : true},
            {where : {id}}
        )

        return res.status(200).json({success : true ,message : "Event deleted successfully"})
    } catch (error) {
        return res.status(500).json({success : false, message : error.message})
    }
} 

async function getParticipantEvent(req,res) {
    const {userId} = req.body
     try {
const events = await Event.findAll({
  where: {
    isDeleted: false,
  },

  include: [
    {
      model: User,
      as: "creator",
      attributes: ["id", "name"],
    },
    {
      model: EventParticipant,
      as: "eventParticipants", 
      attributes: ["status"],
      where: {
        user_id: userId,
      },
      required: false,
    },
  ],
});
    return res.status(200).json({success : true, events})
    } catch (error) {
        return res.status(500).json({success : false, message : error.message})
    }
}

async function eventRequest(req,res) {
    const {eventId, userId} = req.body;
   try {
        await EventParticipant.create({
            event_id : eventId,
            user_id : userId,
            status : "pending"
        })

        return res.status(200).json({success : true ,message : "Request sent successfully"})
    } catch (error) {
        return res.status(500).json({success : false, message : error.message})
    }
}


async function showRequest(req,res) {
    const user = req.user;
    console.log(user);
    
    const eventRequests = await EventParticipant.findAll({
        where : {status : "pending"},
  include: [
    {
      model: Event,
      required: true,
      attributes: ["id", "name"],
      where: {
        creator_id: user.id, 
        isDeleted: false,
      },
    },
    {
      model: User,
      required: true,
      attributes: ["id", "name"],
    },
  ],
  attributes: ["id", "status", "joined_at"],
});

return res.status(200).json({eventRequests})
}

async function outcomeOfRequest(req,res) {
    try {
        const {outcome, eventId, userId, tableId}  = req.body;
        console.log(outcome);
        
        if(outcome == "Accept") {
            await EventParticipant.update(
                {status : "approved"},
                {where : 
                    {id : tableId,
                    event_id : eventId,
                    user_id : userId
                    }
                }
            )
        }   else if(outcome == "Reject") {
               await EventParticipant.update(
                {status : "rejected"},
                {where : 
                    {id : tableId,
                    event_id : eventId,
                    user_id : userId
                    }
                }
            )
        }

        return res.status(200).json({success : true})
    } catch (error) {
        return res.status(200).json({success : false, msg : error.message})
    }
}

async function getParticipants(req,res) {
    const user = req.user
    
    try {
        const approvedParticipants = await EventParticipant.findAll({
  where: {
    status: "approved",
  },
  include: [
    {
      model: User,
      attributes: ["id", "name"],
    },
    {
      model: Event,
      attributes: ["id", "name"],
      where: {
        creator_id: user.id, // 👈 filter by specific organizer
      },
    },
  ],
});
    
return res.status(200).json({success : true, approvedParticipants})
    } catch (error) {
         return res.status(500).json({ message: error.message});
    }
}

async function getSpecificParticipant(req,res) {
    const {eventId} = req.body
    try {
            const participants = await EventParticipant.findAll({
      where: {
        event_id: eventId,
        status : "approved"
      },
      include: [
        {
          model: User,
          attributes: ["name"],
          required: true,
        },
      ],
    });

    return res.status(200).json({success : true,participants})
    } catch (error) {
        return res.status(500).json({success : false ,message: error.message});
    }
}

export const eventsFunction = {
    createEvent, 
    getAllEvents, 
    deleteEvent, 
    getParticipantEvent, 
    eventRequest, 
    showRequest,
    outcomeOfRequest,
    getParticipants,
    getSpecificParticipant
}