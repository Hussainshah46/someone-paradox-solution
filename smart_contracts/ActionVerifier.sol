// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title ActionVerifier
 * @dev SOMEONE Platform - Blockchain Transparency Layer
 * Logs and verifies civic actions on-chain for accountability
 */
contract ActionVerifier {
    
    struct Action {
        string problemId;
        string actionHash;   // SHA-256 of (photo + GPS + timestamp)
        uint256 timestamp;
        address actor;
        bool verified;
    }

    struct Problem {
        string problemId;
        address[] activators;
        bool isActive;
        uint256 activatedAt;
    }

    mapping(bytes32 => Action) public actions;
    mapping(string => Problem) public problems;
    
    event ActionLogged(bytes32 indexed actionId, address indexed actor, string problemId);
    event ProblemActivated(string indexed problemId, address[] activators);
    event MilestoneVerified(string indexed problemId, uint256 milestoneIndex, address verifier);

    modifier problemMustExist(string memory _problemId) {
        require(problems[_problemId].isActive, "Problem not activated on-chain");
        _;
    }

    /**
     * @dev Activate a problem when 3 people commit
     */
    function activateProblem(string memory _problemId, address[] memory _activators) public {
        require(_activators.length >= 3, "Requires at least 3 activators");
        
        problems[_problemId] = Problem({
            problemId: _problemId,
            activators: _activators,
            isActive: true,
            activatedAt: block.timestamp
        });

        emit ProblemActivated(_problemId, _activators);
    }

    /**
     * @dev Log a verifiable action (milestone proof)
     * @param _problemId The off-chain MongoDB ID of the problem
     * @param _actionHash SHA-256 hash of the proof (photo + GPS coords + timestamp)
     */
    function logAction(
        string memory _problemId,
        string memory _actionHash
    ) public returns (bytes32) {
        bytes32 actionId = keccak256(abi.encodePacked(
            _problemId, _actionHash, block.timestamp, msg.sender
        ));

        actions[actionId] = Action({
            problemId: _problemId,
            actionHash: _actionHash,
            timestamp: block.timestamp,
            actor: msg.sender,
            verified: true
        });

        emit ActionLogged(actionId, msg.sender, _problemId);
        return actionId;
    }

    /**
     * @dev Verify a specific action by its ID
     */
    function verifyAction(bytes32 _actionId) public view returns (
        string memory problemId,
        string memory actionHash,
        uint256 timestamp,
        address actor,
        bool verified
    ) {
        Action memory a = actions[_actionId];
        return (a.problemId, a.actionHash, a.timestamp, a.actor, a.verified);
    }

    /**
     * @dev Get the number of activators for a problem
     */
    function getActivatorCount(string memory _problemId) public view returns (uint256) {
        return problems[_problemId].activators.length;
    }
}
